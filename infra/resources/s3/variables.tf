variable "bucket_name" {
  description = "Nome do bucket de state; na AWS deve ser globalmente único."
  type        = string
  default     = "terraform-explica-ai-backend"
}

variable "floci_endpoint" {
  description = "Endpoint S3 do Floci em dev. Null utiliza a AWS em prod."
  type        = string
  default     = null
}
