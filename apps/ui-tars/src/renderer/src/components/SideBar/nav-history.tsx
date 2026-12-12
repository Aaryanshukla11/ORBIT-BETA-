/**
 
 */
import { useMemo, useState } from 'react';
import {
  CheckSquare,
  MoreHorizontal,
  Trash2,
  History,
  ChevronRight,
  Laptop,
  Compass,
  X,
} from 'lucide-react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@renderer/components/ui/dropdown-menu';
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '@renderer/components/ui/sidebar';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@renderer/components/ui/collapsible';
import { SessionItem } from '@renderer/db/session';
import { ShareOptions } from './share';

import { Operator } from '@main/store/types';
import { Checkbox } from '@renderer/components/ui/checkbox';
import { DeleteSessionDialog } from '@renderer/components/AlertDialog/delSessionDialog';

const getIcon = (operator: Operator, isActive: boolean) => {
  const isRemote =
    operator === Operator.RemoteComputer || operator === Operator.RemoteBrowser;
  const isComputer =
    operator === Operator.LocalComputer || operator === Operator.RemoteComputer;

  const MainIcon = isComputer ? Laptop : Compass;

  return (
    <div className="relative flex items-center gap-1">
      <MainIcon
        className={`w-4 h-4 ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
      />
      <div
        className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full text-[6px] flex items-center justify-center font-bold leading-none bg-slate-200 dark:bg-slate-900 border ${isActive ? 'text-cyan-700 dark:text-cyan-300 border-cyan-500/60' : 'text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700'}`}
      >
        {isRemote ? 'R' : 'L'}
      </div>
    </div>
  );
};

export function NavHistory({
  currentSessionId,
  history,
  onSessionClick,
  onSessionDelete,
  onSessionsDelete,
}: {
  currentSessionId: string;
  history: SessionItem[];
  onSessionClick: (id: string) => void;
  onSessionDelete: (id: string) => void;
  onSessionsDelete?: (ids: string[]) => void;
}) {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [pendingDeleteIds, setPendingDeleteIds] = useState<string[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isHistoryOpen, setIsHistoryOpen] = useState(true);
  const { setOpen, state } = useSidebar();

  const historyIds = useMemo(
    () => new Set(history.map((item) => item.id)),
    [history],
  );
  const validSelectedIds = useMemo(
    () => new Set([...selectedIds].filter((id) => historyIds.has(id))),
    [selectedIds, historyIds],
  );
  const isSelectionMode = validSelectedIds.size > 0;
  const allSelected =
    history.length > 0 && validSelectedIds.size === history.length;

  const toggleSelect = (sessionId: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(sessionId)) {
        next.delete(sessionId);
      } else {
        next.add(sessionId);
      }
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(history.map((item) => item.id)));
    }
  };

  const clearSelection = () => {
    setSelectedIds(new Set());
  };

  const handleDelete = (sessionId: string) => {
    setPendingDeleteIds([sessionId]);
    setIsDeleteDialogOpen(true);
  };

  const handleBulkDelete = () => {
    if (!validSelectedIds.size) return;
    setPendingDeleteIds(Array.from(validSelectedIds));
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteDialogChange = (open: boolean) => {
    setIsDeleteDialogOpen(open);
    if (!open) {
      setPendingDeleteIds([]);
    }
  };

  const confirmDelete = () => {
    if (!pendingDeleteIds.length) return;
    if (onSessionsDelete) {
      onSessionsDelete(pendingDeleteIds);
    } else {
      pendingDeleteIds.forEach((sessionId) => onSessionDelete(sessionId));
    }
    setSelectedIds((prev) => {
      const next = new Set(prev);
      pendingDeleteIds.forEach((sessionId) => next.delete(sessionId));
      return next;
    });
    setPendingDeleteIds([]);
    setIsDeleteDialogOpen(false);
  };

  const handleHistory = () => {
    if (state === 'collapsed') {
      setOpen(true);
      setTimeout(() => {
        setIsHistoryOpen(true);
      }, 10);
    }
  };

  return (
    <>
      <SidebarGroup>
        <SidebarMenu className="items-center">
          <Collapsible
            key={'History'}
            asChild
            open={isHistoryOpen}
            onOpenChange={setIsHistoryOpen}
            className="group/collapsible"
          >
            <SidebarMenuItem className="w-full flex flex-col items-center">
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  className="!pr-2 font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-colors"
                  onClick={handleHistory}
                >
                  <History strokeWidth={2} />
                  <span>History</span>
                  <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent className="w-full">
                {isSelectionMode && history.length > 0 && (
                  <div
                    data-testid="history-bulk-bar"
                    className="mx-3 mb-1.5 flex items-center justify-between gap-1 rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-2.5 py-1.5 text-xs group-data-[collapsible=icon]:hidden"
                  >
                    <label className="flex items-center gap-2 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white cursor-pointer min-w-0">
                      <Checkbox
                        checked={allSelected}
                        onCheckedChange={toggleSelectAll}
                        aria-label={allSelected ? 'Deselect all' : 'Select all'}
                        className="border-slate-400 dark:border-slate-500 cursor-pointer"
                      />
                      <span className="font-medium truncate">
                        {validSelectedIds.size} selected
                      </span>
                    </label>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={handleBulkDelete}
                        aria-label={`Delete ${validSelectedIds.size} selected`}
                        title={`Delete (${validSelectedIds.size})`}
                        className="inline-flex items-center gap-1 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-600 dark:text-red-400 px-2 py-1 font-medium transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                      <button
                        type="button"
                        onClick={clearSelection}
                        aria-label="Cancel selection"
                        title="Cancel selection"
                        className="inline-flex items-center justify-center rounded-lg p-1 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
                <SidebarMenuSub className="!mr-0 !pr-1">
                  {history.map((item) => {
                    const isSelected = validSelectedIds.has(item.id);
                    const isActive = item.id === currentSessionId;
                    return (
                      <SidebarMenuSubItem key={item.id} className="group/item">
                        <SidebarMenuSubButton
                          className={`rounded-xl py-5 cursor-pointer transition-all duration-200 ${
                            isSelected
                              ? 'text-slate-900 dark:text-white bg-blue-500/10 dark:bg-blue-400/15 border border-blue-500/30 dark:border-blue-400/30 font-medium'
                              : isActive
                                ? 'text-slate-900 dark:text-white bg-black/10 dark:bg-white/10 border border-black/10 dark:border-white/15 backdrop-blur-md shadow-sm font-medium'
                                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-black/5 dark:hover:bg-white/5 border border-transparent'
                          }`}
                          onClick={() => {
                            if (isSelectionMode) {
                              toggleSelect(item.id);
                            } else {
                              onSessionClick(item.id);
                            }
                          }}
                        >
                          <span
                            onClick={(e) => e.stopPropagation()}
                            className="relative flex items-center justify-center w-4 h-4 shrink-0"
                          >
                            {!isSelectionMode && (
                              <span className="group-hover/item:hidden">
                                {getIcon(item.meta.operator, isActive)}
                              </span>
                            )}
                            <Checkbox
                              checked={isSelected}
                              onCheckedChange={() => toggleSelect(item.id)}
                              aria-label={`Select ${item.name}`}
                              className={
                                isSelectionMode
                                  ? 'flex border-slate-400 dark:border-slate-500 cursor-pointer'
                                  : 'hidden group-hover/item:flex border-slate-400 dark:border-slate-500 cursor-pointer'
                              }
                            />
                          </span>
                          <span className="max-w-38 truncate">{item.name}</span>
                        </SidebarMenuSubButton>
                        {!isSelectionMode && (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <SidebarMenuAction className="invisible group-hover/item:visible [&[data-state=open]]:visible mt-1">
                                <MoreHorizontal />
                                <span className="sr-only">More</span>
                              </SidebarMenuAction>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                              className="rounded-lg"
                              side={'right'}
                              align={'start'}
                            >
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleSelect(item.id);
                                }}
                              >
                                <CheckSquare />
                                <span>Select</span>
                              </DropdownMenuItem>
                              <ShareOptions sessionId={item.id} />
                              <DropdownMenuItem
                                className="text-red-400 focus:bg-red-50 focus:text-red-500"
                                onClick={() => handleDelete(item.id)}
                              >
                                <Trash2 className="text-red-400" />
                                <span>Delete</span>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </SidebarMenuSubItem>
                    );
                  })}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        </SidebarMenu>
      </SidebarGroup>
      <DeleteSessionDialog
        open={isDeleteDialogOpen}
        onOpenChange={handleDeleteDialogChange}
        onConfirm={confirmDelete}
        count={pendingDeleteIds.length}
      />
    </>
  );
}
