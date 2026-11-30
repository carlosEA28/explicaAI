data "aws_availability_zones" "available" {
  state = "available"
}

locals {
  availability_zones = slice(data.aws_availability_zones.available.names, 0, 2)
  # Preserva os blocos existentes: /24 para a VPC padrão /16, com índices de 1 a 6.
  subnet_newbits = 8
}

resource "aws_vpc" "explica-ai-vpc" {
  cidr_block = var.explica-ai-vpc-cidr-block
  tags = {
    Name = "explica-ai-vpc"
  }
}

#SUBNETS
resource "aws_subnet" "explica-ai-public-subnet-az1" {
  vpc_id            = aws_vpc.explica-ai-vpc.id
  cidr_block        = cidrsubnet(var.explica-ai-vpc-cidr-block, local.subnet_newbits, 1)
  availability_zone = local.availability_zones[0]

  tags = {
    Name = "explica-ai-public-subnet ${local.availability_zones[0]}"
  }
}

resource "aws_subnet" "explica-ai-public-subnet-az2" {
  vpc_id            = aws_vpc.explica-ai-vpc.id
  cidr_block        = cidrsubnet(var.explica-ai-vpc-cidr-block, local.subnet_newbits, 2)
  availability_zone = local.availability_zones[1]

  tags = {
    Name = "explica-ai-public-subnet ${local.availability_zones[1]}"
  }
}

resource "aws_subnet" "explica-ai-private-subnet-az1" {
  vpc_id            = aws_vpc.explica-ai-vpc.id
  cidr_block        = cidrsubnet(var.explica-ai-vpc-cidr-block, local.subnet_newbits, 3)
  availability_zone = local.availability_zones[0]

  tags = {
    Name = "Private Subnet ${local.availability_zones[0]}"
  }
}

resource "aws_subnet" "explica-ai-private-subnet-az2" {
  vpc_id            = aws_vpc.explica-ai-vpc.id
  cidr_block        = cidrsubnet(var.explica-ai-vpc-cidr-block, local.subnet_newbits, 4)
  availability_zone = local.availability_zones[1]

  tags = {
    Name = "Private Subnet ${local.availability_zones[1]}"
  }
}

resource "aws_subnet" "explica-ai-private-subnet-DB-az1" {
  vpc_id            = aws_vpc.explica-ai-vpc.id
  cidr_block        = cidrsubnet(var.explica-ai-vpc-cidr-block, local.subnet_newbits, 5)
  availability_zone = local.availability_zones[0]

  tags = {
    Name = "Private Subnet DB ${local.availability_zones[0]}"
  }
}

resource "aws_subnet" "explica-ai-private-subnet-DB-az2" {
  vpc_id            = aws_vpc.explica-ai-vpc.id
  cidr_block        = cidrsubnet(var.explica-ai-vpc-cidr-block, local.subnet_newbits, 6)
  availability_zone = local.availability_zones[1]

  tags = {
    Name = "Private Subnet DB ${local.availability_zones[1]}"
  }
}

# INTERNET GATEWAY

resource "aws_internet_gateway" "explica-ai-IGW" {
  vpc_id = aws_vpc.explica-ai-vpc.id

  tags = {
    Name = "explica-ai-IGW"
  }
}

#NAT GATEWAY

# declara o elastic ip para o NAT Gateway
resource "aws_eip" "explica_ai_nat_eip" {
  domain = "vpc"

  tags = {
    Name = "explica-ai-nat-eip"
  }
}

resource "aws_nat_gateway" "explica-ai-NGW" {
  allocation_id = aws_eip.explica_ai_nat_eip.id
  subnet_id     = aws_subnet.explica-ai-public-subnet-az1.id

  tags = {
    Name = "gw NAT"
  }

  # O NAT público precisa do Internet Gateway anexado à VPC.
  depends_on = [aws_internet_gateway.explica-ai-IGW]
}

# ROUTE TABLES
# Subnets públicas: saída para a internet pelo Internet Gateway.
resource "aws_route_table" "explica-ai-rt-public" {
  vpc_id = aws_vpc.explica-ai-vpc.id

  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.explica-ai-IGW.id
  }

  tags = {
    Name = "explica-ai-rt-public"
  }
}

resource "aws_route_table_association" "explica-ai-rta-public-az1" {
  subnet_id      = aws_subnet.explica-ai-public-subnet-az1.id
  route_table_id = aws_route_table.explica-ai-rt-public.id
}

resource "aws_route_table_association" "explica-ai-rta-public-az2" {
  subnet_id      = aws_subnet.explica-ai-public-subnet-az2.id
  route_table_id = aws_route_table.explica-ai-rt-public.id
}

# Subnets privadas de aplicação: saída pelo NAT compartilhado na AZ1.
resource "aws_route_table" "explica-ai-rt-private" {
  vpc_id = aws_vpc.explica-ai-vpc.id

  route {
    cidr_block     = "0.0.0.0/0"
    nat_gateway_id = aws_nat_gateway.explica-ai-NGW.id
  }

  tags = {
    Name = "explica-ai-rt-private"
  }
}

resource "aws_route_table_association" "explica-ai-rta-private-az1" {
  subnet_id      = aws_subnet.explica-ai-private-subnet-az1.id
  route_table_id = aws_route_table.explica-ai-rt-private.id
}

resource "aws_route_table_association" "explica-ai-rta-private-az2" {
  subnet_id      = aws_subnet.explica-ai-private-subnet-az2.id
  route_table_id = aws_route_table.explica-ai-rt-private.id
}

# Subnets de banco: somente a rota local criada automaticamente pela VPC.
resource "aws_route_table" "explica-ai-rt-db" {
  vpc_id = aws_vpc.explica-ai-vpc.id

  tags = {
    Name = "explica-ai-rt-db"
  }
}

resource "aws_route_table_association" "explica-ai-rta-db-az1" {
  subnet_id      = aws_subnet.explica-ai-private-subnet-DB-az1.id
  route_table_id = aws_route_table.explica-ai-rt-db.id
}

resource "aws_route_table_association" "explica-ai-rta-db-az2" {
  subnet_id      = aws_subnet.explica-ai-private-subnet-DB-az2.id
  route_table_id = aws_route_table.explica-ai-rt-db.id
}
