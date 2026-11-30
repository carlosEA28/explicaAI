terraform {
  required_providers {
    aws = {
      source = "hashicorp/aws"
    }
  }
}

# A prefix list permite criar o SG antes do VPC Origin. O SG gerenciado
# CloudFront-VPCOrigins-Service-SG só existe depois da criação do origin.
# Referência: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html
data "aws_ec2_managed_prefix_list" "cloudfront" {
  name = "com.amazonaws.global.cloudfront.origin-facing"
}

# IaC e Environment são herdadas de default_tags do provider do ambiente.
resource "aws_security_group" "alb" {
  name        = "explica-ai-alb"
  description = "Internal ALB accessed by CloudFront VPC Origin"
  vpc_id      = var.vpc_id

  tags = {
    Name = "sg-alb"
  }
}

resource "aws_security_group" "ecs" {
  name        = "explica-ai-ecs"
  description = "ECS Fargate tasks accessed by the internal ALB"
  vpc_id      = var.vpc_id

  tags = {
    Name = "sg-ecs"
  }
}

resource "aws_security_group" "db" {
  name        = "explica-ai-db"
  description = "Private PostgreSQL accessed only by ECS tasks"
  vpc_id      = var.vpc_id
  egress      = []

  tags = {
    Name = "sg-db"
  }
}

# Regras separadas evitam dependência circular entre os SGs ALB e ECS.
resource "aws_vpc_security_group_ingress_rule" "alb_http" {
  security_group_id = aws_security_group.alb.id
  description       = "HTTP from CloudFront origin-facing addresses"
  prefix_list_id    = data.aws_ec2_managed_prefix_list.cloudfront.id
  ip_protocol       = "tcp"
  from_port         = 80
  to_port           = 80
}

resource "aws_vpc_security_group_egress_rule" "alb_to_ecs" {
  security_group_id            = aws_security_group.alb.id
  description                  = "Application traffic and health checks to ECS"
  referenced_security_group_id = aws_security_group.ecs.id
  ip_protocol                  = "tcp"
  from_port                    = 8080
  to_port                      = 8080
}

resource "aws_vpc_security_group_ingress_rule" "ecs_from_alb" {
  security_group_id            = aws_security_group.ecs.id
  description                  = "Application traffic only from the ALB"
  referenced_security_group_id = aws_security_group.alb.id
  ip_protocol                  = "tcp"
  from_port                    = 8080
  to_port                      = 8080
}

resource "aws_vpc_security_group_egress_rule" "ecs_to_db" {
  security_group_id            = aws_security_group.ecs.id
  description                  = "PostgreSQL only to the database security group"
  referenced_security_group_id = aws_security_group.db.id
  ip_protocol                  = "tcp"
  from_port                    = 5432
  to_port                      = 5432
}

resource "aws_vpc_security_group_egress_rule" "ecs_https" {
  security_group_id = aws_security_group.ecs.id
  description       = "HTTPS to AWS services and external APIs through NAT"
  cidr_ipv4         = "0.0.0.0/0"
  ip_protocol       = "tcp"
  from_port         = 443
  to_port           = 443
}

# SGs são stateful: respostas às conexões permitidas não exigem regras extras.
resource "aws_vpc_security_group_ingress_rule" "db_from_ecs" {
  security_group_id            = aws_security_group.db.id
  description                  = "PostgreSQL only from ECS tasks"
  referenced_security_group_id = aws_security_group.ecs.id
  ip_protocol                  = "tcp"
  from_port                    = 5432
  to_port                      = 5432
}
