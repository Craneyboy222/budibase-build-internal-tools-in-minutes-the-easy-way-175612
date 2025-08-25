provider "kubernetes" {
  config_path = "~/.kube/config"
}

resource "kubernetes_namespace" "enterprise_app" {
  metadata {
    name = "enterprise-app"
  }
}

resource "kubernetes_deployment" "enterprise_app" {
  metadata {
    name = "enterprise-app"
    namespace = kubernetes_namespace.enterprise_app.metadata[0].name
    labels = {
      app = "enterprise-app"
    }
  }

  spec {
    replicas = 3

    selector {
      match_labels = {
        app = "enterprise-app"
      }
    }

    template {
      metadata {
        labels = {
          app = "enterprise-app"
        }
      }

      spec {
        container {
          image = "enterprise-app-frontend:latest"
          name  = "frontend"

          port {
            container_port = 3000
          }
        }

        container {
          image = "enterprise-app-backend:latest"
          name  = "backend"

          port {
            container_port = 5000
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "enterprise_app" {
  metadata {
    name = "enterprise-app"
    namespace = kubernetes_namespace.enterprise_app.metadata[0].name
  }

  spec {
    selector = {
      app = "enterprise-app"
    }

    port {
      port        = 80
      target_port = 3000
    }
  }
}