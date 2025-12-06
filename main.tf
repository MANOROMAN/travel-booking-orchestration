provider "aws" {
  region = "us-east-1"
}

# API Gateway (Trip Orchestrator)
resource "aws_api_gateway_rest_api" "trip_api" {
  name        = "TripOrchestratorAPI"
  description = "API Gateway for Travel Booking System"
}

# Lambda Functions (Microservices Simulation)
resource "aws_lambda_function" "flight_service" {
  function_name = "flight-service"
  handler       = "main.handler"
  runtime       = "nodejs18.x"
  role          = "arn:aws:iam::123456789012:role/service-role/role"
  memory_size   = 512
}

resource "aws_lambda_function" "hotel_service" {
  function_name = "hotel-service"
  handler       = "main.handler"
  runtime       = "nodejs18.x"
  role          = "arn:aws:iam::123456789012:role/service-role/role"
  memory_size   = 512
}

resource "aws_lambda_function" "payment_service" {
  function_name = "payment-service"
  handler       = "main.handler"
  runtime       = "nodejs18.x"
  role          = "arn:aws:iam::123456789012:role/service-role/role"
  memory_size   = 256
}

# Database (Postgres RDS)
resource "aws_db_instance" "default" {
  allocated_storage    = 20
  storage_type         = "gp2"
  engine               = "postgres"
  engine_version       = "15.3"
  instance_class       = "db.t3.micro"
  db_name              = "travel_db"
  username             = "admin"
  password             = "password123"
  parameter_group_name = "default.postgres15"
  skip_final_snapshot  = true
}

# Budget (AWS Budgets)
resource "aws_budgets_budget" "cost_budget" {
  name              = "monthly-budget"
  budget_type       = "COST"
  limit_amount      = "50"
  limit_unit        = "USD"
  time_unit         = "MONTHLY"
}
