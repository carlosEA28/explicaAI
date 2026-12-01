locals {
  buckets = toset(concat(["frontend", "mobile"], var.create_media_bucket ? ["media"] : []))
}

resource "aws_s3_bucket" "application" {
  for_each = local.buckets

  # O provider gera e preserva no state um sufixo único para cada bucket.
  bucket_prefix = "explicai-${each.key}-${var.environment}-"
  force_destroy = false

  # IaC e Environment são herdadas de default_tags do provider do ambiente.
  tags = {
    Name = "explicai-${each.key}-${var.environment}"
  }
}

resource "aws_s3_bucket_public_access_block" "application" {
  for_each = aws_s3_bucket.application

  bucket                  = each.value.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_ownership_controls" "application" {
  for_each = aws_s3_bucket.application

  bucket = each.value.id

  rule {
    object_ownership = "BucketOwnerEnforced"
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "application" {
  for_each = aws_s3_bucket.application

  bucket = each.value.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_s3_bucket_versioning" "application" {
  for_each = aws_s3_bucket.application

  bucket = each.value.id

  versioning_configuration {
    status = "Enabled"
  }
}
