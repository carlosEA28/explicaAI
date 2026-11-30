output "bucket_name" {
  description = "Nome do bucket do Terraform state."
  value       = aws_s3_bucket.terraform_state.id
}

output "bucket_arn" {
  description = "ARN do bucket do Terraform state."
  value       = aws_s3_bucket.terraform_state.arn
}
