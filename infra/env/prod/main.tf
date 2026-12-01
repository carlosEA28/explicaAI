module "vpc" {
  source                    = "../../resources/vpc"
  explica-ai-vpc-cidr-block = var.explica-ai-vpc-cidr-block
}

module "security" {
  source = "../../resources/security"
  vpc_id = module.vpc.vpc_id
}

module "storage" {
  source              = "../../resources/storage"
  environment         = var.explica-ai-env
  create_media_bucket = var.create_media_bucket
}
