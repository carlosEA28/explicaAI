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
