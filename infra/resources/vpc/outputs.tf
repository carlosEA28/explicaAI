output "vpc_id" {
  description = "The ID of the vpc"
  value       = aws_vpc.explica-ai-vpc.id
}

output "vpc_region" {
  description = "The vpc region"
  value       = aws_vpc.explica-ai-vpc.region
}

output "public_subnet_ids" {
  description = "IDs das duas subnets públicas"
  value = [
    aws_subnet.explica-ai-public-subnet-az1.id,
    aws_subnet.explica-ai-public-subnet-az2.id,
  ]
}

output "private_app_subnet_ids" {
  description = "IDs das duas subnets privadas de aplicação"
  value = [
    aws_subnet.explica-ai-private-subnet-az1.id,
    aws_subnet.explica-ai-private-subnet-az2.id,
  ]
}

output "private_db_subnet_ids" {
  description = "IDs das duas subnets isoladas de banco"
  value = [
    aws_subnet.explica-ai-private-subnet-DB-az1.id,
    aws_subnet.explica-ai-private-subnet-DB-az2.id,
  ]
}

output "vpc_cidr_block" {
  description = "CIDR da VPC"
  value       = aws_vpc.explica-ai-vpc.cidr_block
}
