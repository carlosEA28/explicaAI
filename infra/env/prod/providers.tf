terraform {
  required_version = ">= 1.10.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "6.74.0"
    }
  }
  backend "s3" {
    bucket       = "terraform-explica-ai-backend"
    key          = "infra/env/prod/terraform.tfstate"
    region       = "us-east-1"
    use_lockfile = true
  }
}

provider "aws" {
  default_tags {
    tags = {
      IaC         = "true"
      Environment = var.explica-ai-env
    }
  }

  region = "us-east-1"
}
