variable "explica-ai-env" {
  description = "Environment tag for infrastructure"
  type        = string
  default     = "dev"
}

variable "explica-ai-vpc-cidr-block" {
  description = "The vpc cidr Block"
  type        = string
  default     = "10.0.0.0/16"
}

variable "create_media_bucket" {
  description = "Criar o bucket de áudio e vídeo para o backend."
  type        = bool
  default     = true
  nullable    = false
}
