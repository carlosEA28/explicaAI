provider "aws" {
  region = "us-east-1"

  access_key                  = var.floci_endpoint != null ? "test" : null
  secret_key                  = var.floci_endpoint != null ? "test" : null
  skip_credentials_validation = var.floci_endpoint != null
  skip_metadata_api_check     = var.floci_endpoint != null
  skip_requesting_account_id  = var.floci_endpoint != null
  s3_use_path_style           = var.floci_endpoint != null

  endpoints {
    s3 = var.floci_endpoint
  }
}

