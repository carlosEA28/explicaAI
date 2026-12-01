output "buckets" {
  description = "Nome, ARN e domínio regional dos buckets, por finalidade (frontend, mobile e media quando habilitado)."
  value = {
    for purpose, bucket in aws_s3_bucket.application : purpose => {
      name                 = bucket.id
      arn                  = bucket.arn
      regional_domain_name = bucket.bucket_regional_domain_name
    }
  }

  depends_on = [
    aws_s3_bucket_public_access_block.application,
    aws_s3_bucket_ownership_controls.application,
    aws_s3_bucket_server_side_encryption_configuration.application,
    aws_s3_bucket_versioning.application,
  ]
}
