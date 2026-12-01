output "vpc_id" {
  description = "ID da VPC"
  value       = module.vpc.vpc_id
}

output "public_subnet_ids" {
  description = "IDs das duas subnets públicas"
  value       = module.vpc.public_subnet_ids
}

output "private_app_subnet_ids" {
  description = "IDs das duas subnets privadas de aplicação"
  value       = module.vpc.private_app_subnet_ids
}

output "private_db_subnet_ids" {
  description = "IDs das duas subnets isoladas de banco"
  value       = module.vpc.private_db_subnet_ids
}

output "vpc_cidr_block" {
  description = "CIDR da VPC"
  value       = module.vpc.vpc_cidr_block
}

output "sg_alb_id" {
  description = "ID do Security Group do ALB interno."
  value       = module.security.sg_alb_id
}

output "sg_ecs_id" {
  description = "ID do Security Group das tasks ECS Fargate."
  value       = module.security.sg_ecs_id
}

output "sg_db_id" {
  description = "ID do Security Group do PostgreSQL privado."
  value       = module.security.sg_db_id
}

output "storage_buckets" {
  description = "Nome, ARN e domínio regional dos buckets das aplicações, por finalidade."
  value       = module.storage.buckets
}
