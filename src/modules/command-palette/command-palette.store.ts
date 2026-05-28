import { defineStore } from 'pinia';
import _ from 'lodash';
import type { PaletteOption } from './command-palette.types';
import { useToolStore } from '@/tools/tools.store';
import { useFuzzySearch } from '@/composable/fuzzySearch';
import { useStyleStore } from '@/stores/style.store';

import SunIcon from '~icons/mdi/white-balance-sunny';
import GithubIcon from '~icons/mdi/github';
import BugIcon from '~icons/mdi/bug-outline';
import DiceIcon from '~icons/mdi/dice-5';
import InfoIcon from '~icons/mdi/information-outline';

export const useCommandPaletteStore = defineStore('command-palette', () => {
  const toolStore = useToolStore();
  const styleStore = useStyleStore();
  const router = useRouter();
  const searchPrompt = ref('');

  const toolsOptions = toolStore.tools.map(tool => ({
    ...tool,
    to: tool.path,
    toolCategory: tool.category,
    category: '工具',
  }));

  const searchOptions: PaletteOption[] = [
    ...toolsOptions,
    {
      name: '随机工具',
      description: '从列表中随机获取一个工具。',
      action: () => {
        const { path } = _.sample(toolStore.tools)!;
        router.push(path);
      },
      icon: DiceIcon,
      category: '工具',
      keywords: ['random', 'tool', 'pick', 'choose', 'select', '随机', '工具'],
      closeOnSelect: true,
    },
    {
      name: '切换深色模式',
      description: '开启或关闭深色模式。',
      action: () => styleStore.toggleDark(),
      icon: SunIcon,
      category: '操作',
      keywords: ['dark', 'theme', 'toggle', 'mode', 'light', 'system', '深色', '主题', '切换'],
    },
    {
      name: 'GitHub 仓库',
      href: 'https://github.com/SniperNeptune/tools-web',
      category: '外部链接',
      description: '在 GitHub 上查看 tools-web 源代码。',
      keywords: ['github', 'repo', 'repository', 'source', 'code', '仓库', '源码'],
      icon: GithubIcon,
    },
    {
      name: '报告 Bug 或问题',
      description: '报告 Bug 或问题以帮助改进 IT工具箱。',
      href: 'https://github.com/SniperNeptune/tools-web/issues/new/choose',
      category: '操作',
      keywords: ['report', 'issue', 'bug', 'problem', 'error', '报告', '问题', '错误'],
      icon: BugIcon,
    },
    {
      name: '关于',
      description: '了解更多关于 IT工具箱。',
      to: '/关于',
      category: '页面',
      keywords: ['about', 'learn', 'more', 'info', 'information', '关于', '了解更多'],
      icon: InfoIcon,
    },
  ];

  const { searchResult } = useFuzzySearch({
    search: searchPrompt,
    data: searchOptions,
    options: {
      keys: [{ name: 'name', weight: 2 }, 'description', 'keywords', 'category'],
      threshold: 0.3,
    },
  });

  const filteredSearchResult = computed(() =>
    _.chain(searchResult.value).groupBy('category').mapValues(categoryOptions => _.take(categoryOptions, 5)).value());

  return {
    filteredSearchResult,
    searchPrompt,
  };
});
