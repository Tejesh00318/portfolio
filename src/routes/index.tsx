import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gandla Tejesh — DevOps & Cloud Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Gandla Tejesh, a cloud and DevOps engineer in Bangalore. AWS, Docker, Kubernetes, CI/CD, Terraform, and Ansible.",
      },
    ],
  }),
  component: Portfolio,
});
