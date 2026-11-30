module "security" {
  source = "../../resources/security"
  vpc_id = module.vpc.vpc_id
}
