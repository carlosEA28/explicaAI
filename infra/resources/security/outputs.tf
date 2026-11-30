output "sg_alb_id" {
  description = "ID do Security Group do ALB interno."
  value       = aws_security_group.alb.id
}

output "sg_ecs_id" {
  description = "ID do Security Group das tasks ECS Fargate."
  value       = aws_security_group.ecs.id
}

output "sg_db_id" {
  description = "ID do Security Group do PostgreSQL privado."
  value       = aws_security_group.db.id
}
