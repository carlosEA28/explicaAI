variable "environment" {
  description = "Ambiente usado nos nomes dos buckets das aplicações."
  type        = string
  nullable    = false

  validation {
    condition     = contains(["dev", "prod"], var.environment)
    error_message = "O ambiente deve ser dev ou prod."
  }
}

variable "create_media_bucket" {
  description = "Cria o bucket de áudio e vídeo quando o backend utiliza S3."
  type        = bool
  default     = true
  nullable    = false
}
