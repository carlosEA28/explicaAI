variable "explica-ai-vpc-cidr-block" {
  description = "The vpc cidr Block"
  type        = string
  default     = "10.0.0.0/16"

  validation {
    condition = try(
      cidrnetmask(var.explica-ai-vpc-cidr-block) != "" &&
      tonumber(split("/", var.explica-ai-vpc-cidr-block)[1]) >= 16 &&
      tonumber(split("/", var.explica-ai-vpc-cidr-block)[1]) <= 20,
      false
    )
    error_message = "Informe um CIDR IPv4 de /16 a /20 para a VPC; as subnets usam 8 bits adicionais e devem ter prefixo de até /28."
  }
}

variable "private_subnet_cidr" {
  description = "Bloco CIDR IPv4 da sub-rede privada."
  type        = string
  default     = "10.0.1.0/24"

  validation {
    condition     = can(cidrnetmask(var.private_subnet_cidr))
    error_message = "Informe um CIDR IPv4 válido."
  }
}
