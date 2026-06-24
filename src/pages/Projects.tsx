import { useState } from "react";
import { Grid2X2, ListFilter, MoreHorizontal, Plus, Star, Trash2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/shared/Button";
import { Card } from "../components/shared/Card";
import { Skeleton } from "../components/shared/Skeleton";
import { fetchProjects, updateProject, deleteProject } from "../services/projects";
import { useUiStore } from "../stores/uiStore";
import { useRegionStore } from '@/features/regions/store';
import { useRegions } from '@/features/regions/hooks/useRegions';
import { useToastStore } from "../stores/toastStore";
import type { Project } from '@/types/domain';

export function Projects() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const addToast = useToastStore((state) => state.addToast);
  const setProjectModalOpen = useUiStore((state) => state.setProjectModalOpen);

  const { data: regions = [] } = useRegions();
  const selectRegion = useRegionStore((state) => state.selectRegion);
  const setYear = useRegionStore((state) => state.setYear);
  const setSeason = useRegionStore((state) => state.setSeason);

  const { data = [], isLoading } = useQuery(["projects"], fetchProjects);

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const toggleFavoriteMutation = useMutation(
    (project: Project) => updateProject(project.id, { isFavorite: !project.isFavorite }),
    {
      onSuccess: (updated) => {
        queryClient.setQueryData<Project[]>(["projects"], (old) => {
          if (!old) return [];
          return old.map((p) => (p.id === updated.id ? { ...p, isFavorite: updated.isFavorite } : p));
        });
        addToast(updated.isFavorite ? "Added to favorites." : "Removed from favorites.", "success");
      },
      onError: () => {
        addToast("Failed to update project.", "error");
      }
    }
  );

  const deleteMutation = useMutation((id: string) => deleteProject(id), {
    onSuccess: (_, deletedId) => {
      queryClient.setQueryData<Project[]>(["projects"], (old) => {
        if (!old) return [];
        return old.filter((p) => p.id !== deletedId);
      });
      addToast("Project deleted successfully.", "success");
    },
    onError: () => {
      addToast("Failed to delete project.", "error");
    }
  });

  const handleCardClick = (project: Project) => {
    // Find matching region
    const matchedRegion = regions.find(
      (r) =>
        r.name.toLowerCase() === project.region.toLowerCase() ||
        r.slug.toLowerCase() === project.region.toLowerCase()
    );
    if (matchedRegion) {
      selectRegion(matchedRegion);
    }
    setYear(project.year);
    if (project.season) {
      setSeason(project.season);
    }
    addToast(`Workspace loaded: ${project.name}`, "info");
    navigate("/dashboard");
  };

  return (
    <div>
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-4xl">Projects</h1>
            <p className="text-muted text-sm mt-1">Saved, recent, and favorite workspaces.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline"><ListFilter className="h-5 w-5" /> Filter</Button>
            <Button variant="outline"><Grid2X2 className="h-5 w-5" /> Grid</Button>
            <Button onClick={() => setProjectModalOpen(true)}><Plus className="h-5 w-5 mr-1.5" /> New Project</Button>
          </div>
        </div>

        {isLoading ? (
          <Skeleton className="mt-8 h-72" />
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {data.length === 0 ? (
              <Card className="col-span-3 text-center py-12 text-muted">
                No projects saved yet. Create your first workspace using the button above.
              </Card>
            ) : (
              data.map((project) => (
                <Card
                  key={project.id}
                  className="overflow-hidden p-0 flex flex-col group cursor-pointer hover:border-primary/40 dark:hover:border-primary/40 hover:shadow-lg transition-all duration-200"
                  onClick={() => handleCardClick(project)}
                >
                  <div className="h-36 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 border-b border-border flex items-center justify-center font-mono text-[10px] text-muted tracking-widest font-semibold group-hover:from-slate-200/50 group-hover:to-slate-300/50 dark:group-hover:from-slate-800/80 dark:group-hover:to-slate-900/80 transition-colors">
                    SATELLITE IMAGE
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between relative">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-heading text-xl group-hover:text-primary transition-colors truncate">
                          {project.name}
                        </h3>
                        {/* More Horizontal Actions */}
                        <div className="relative">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenMenuId(openMenuId === project.id ? null : project.id);
                            }}
                            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 text-muted hover:text-foreground transition-colors"
                          >
                            <MoreHorizontal className="h-5 w-5" />
                          </button>
                          {openMenuId === project.id && (
                            <>
                              <div
                                className="fixed inset-0 z-[100]"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenMenuId(null);
                                }}
                              />
                              <div
                                className="absolute right-0 mt-1 w-36 rounded-xl border bg-white dark:bg-slate-900 shadow-xl p-1 z-[110] border-border text-slate-850 dark:text-slate-150"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleFavoriteMutation.mutate(project);
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full flex items-center gap-2 text-left text-xs px-2.5 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 font-semibold text-slate-700 dark:text-slate-350"
                                >
                                  <Star className="h-3.5 w-3.5" />
                                  {project.isFavorite ? "Unfavorite" : "Favorite"}
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteMutation.mutate(project.id);
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full flex items-center gap-2 text-left text-xs px-2.5 py-2 rounded-lg text-rose-500 hover:bg-rose-500/10 font-semibold"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  Delete
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                      <p className="mt-1 text-sm text-muted">
                        {project.region} • {project.year} • {project.season}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xs text-muted">{project.updatedAt}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavoriteMutation.mutate(project);
                        }}
                        className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            project.isFavorite
                              ? "text-amber-500 fill-amber-500"
                              : "text-muted hover:text-amber-500"
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
