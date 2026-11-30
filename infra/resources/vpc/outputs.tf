output "vpc_id" {
  description = "The ID of the vpc"
  value       = aws_vpc.explica-ai-vpc.id
}

output "vpc_region" {
  description = "The vpc region"
  value       = aws_vpc.explica-ai-vpc.region
}
