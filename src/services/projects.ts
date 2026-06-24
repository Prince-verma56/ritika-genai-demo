import { api } from "./api";
import type { Project } from "../types/domain";

export async function fetchProjects() {
  const { data } = await api.get<Project[]>("/projects");
  return data;
}

export async function createProject(project: Omit<Project, "id" | "updatedAt">) {
  const { data } = await api.post<Project>("/projects", project);
  return data;
}

export async function updateProject(id: string, project: Partial<Project>) {
  const { data } = await api.put<Project>(`/projects/${id}`, project);
  return data;
}

export async function deleteProject(id: string) {
  await api.delete(`/projects/${id}`);
}

