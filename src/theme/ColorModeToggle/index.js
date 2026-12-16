/**
 * 覆盖 Docusaurus 默认的主题切换按钮（swizzle 自 @theme/ColorModeToggle）。
 *
 * 默认实现已经支持"跟随系统"这一态，但提示文案来自英文 i18n 词条
 * （system mode / light mode / dark mode），在中文站点里不易被发现。
 * 这里保留原有的三态循环逻辑，只把文案本地化为中文并让当前状态可读。
 *
 * 三态顺序由 getNextColorMode 决定：
 *   跟随系统(null) -> 浅色(light) -> 深色(dark) -> 跟随系统(null)
 */

import React from 'react';
import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import useIsBrowser from '@docusaurus/useIsBrowser';
import IconLightMode from '@theme/Icon/LightMode';
import IconDarkMode from '@theme/Icon/DarkMode';
import IconSystemColorMode from '@theme/Icon/SystemColorMode';
import styles from './styles.module.css';

function getNextColorMode(colorMode, respectPrefersColorScheme) {
  // 未开启 respectPrefersColorScheme 时只在浅色与深色之间切换
  if (!respectPrefersColorScheme) {
    return colorMode === 'dark' ? 'light' : 'dark';
  }
  switch (colorMode) {
    case null:
      return 'light';
    case 'light':
      return 'dark';
    case 'dark':
      return null;
    default:
      throw new Error(`unexpected color mode ${colorMode}`);
  }
}

function getColorModeLabel(colorMode) {
  switch (colorMode) {
    case null:
      return translate({
        id: 'theme.colorToggle.system',
        message: 'System',
      });
    case 'light':
      return translate({
        id: 'theme.colorToggle.light',
        message: 'Light',
      });
    case 'dark':
      return translate({
        id: 'theme.colorToggle.dark',
        message: 'Dark',
      });
    default:
      throw new Error(`unexpected color mode ${colorMode}`);
  }
}

function CurrentColorModeIcon() {
  // 三个图标始终渲染，靠 data-theme-choice 选择显示哪个。
  // 这样即使 React 尚未 hydrate，图标也是正确的。
  return (
    <>
      <IconLightMode
        aria-hidden
        className={clsx(styles.toggleIcon, styles.lightToggleIcon)}
      />
      <IconDarkMode
        aria-hidden
        className={clsx(styles.toggleIcon, styles.darkToggleIcon)}
      />
      <IconSystemColorMode
        aria-hidden
        className={clsx(styles.toggleIcon, styles.systemToggleIcon)}
      />
    </>
  );
}

function ColorModeToggle({
  className,
  buttonClassName,
  respectPrefersColorScheme,
  value,
  onChange,
}) {
  const isBrowser = useIsBrowser();
  return (
    <div className={clsx(styles.toggle, className)}>
      <button
        className={clsx(
          'clean-btn',
          styles.toggleButton,
          !isBrowser && styles.toggleButtonDisabled,
          buttonClassName,
        )}
        type="button"
        onClick={() =>
          onChange(getNextColorMode(value, respectPrefersColorScheme))
        }
        disabled={!isBrowser}
        title={translate(
          {
            id: 'theme.colorToggle.title',
            message: 'Theme: {mode} (click to switch)',
          },
          {mode: getColorModeLabel(value)},
        )}
        aria-label={translate(
          {
            id: 'theme.colorToggle.ariaLabel',
            message: 'Switch theme (current: {mode})',
          },
          {mode: getColorModeLabel(value)},
        )}>
        <CurrentColorModeIcon />
      </button>
    </div>
  );
}

export default React.memo(ColorModeToggle);
