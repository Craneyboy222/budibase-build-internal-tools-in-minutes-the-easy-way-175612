/*
provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "app_backup" {
  bucket = "enterprise-app-backup-bucket"
  acl    = "private"
}

resource "aws_rds_cluster" "enterprise_db" {
  engine         = "aurora-postgresql"
  master_username = "master"
  master_password = "${var.db_password}"
  backup_retention_period = 5
  preferred_backup_window = "07:00-09:00"
}

resource "aws_eks_cluster" "enterprise_eks" {
  name     = "enterprise-cluster"
  role_arn = aws_iam_role.eks.arn

  vpc_config {
    subnet_ids = ["subnet-12345678", "subnet-87654321"]
  }
}

resource "aws_iam_role" "eks" {
  name = "enterprise-eks-role"
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action = "sts:AssumeRole"
      Effect = "Allow"
      Principal = {
        Service = "eks.amazonaws.com"
      }
    }]
  })
}
*/