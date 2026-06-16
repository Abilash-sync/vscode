# Inline Chat Menu Group Refactor Summary

## Overview
This refactor separates inline chat menu options from the generic "chat" category into dedicated inline chat menu groups (`'0_inline'` and `'1_inline'`). This provides better visual and organizational separation in context menus.

## Changes Made

### 1. Menu Group Names
- **New Groups Created:**
  - `'1_inline'` - Primary inline chat actions in EditorContext menu
  - `'0_inline'` - Inline chat affordance widget menu

### 2. Files Modified

#### `/home/user/vscode/src/vs/workbench/contrib/inlineChat/browser/inlineChatActions.ts`
- **StartSessionAction** (line 70): Changed EditorContext menu group from `'1_chat'` to `'1_inline'`
- **MenuRegistry.appendMenuItem** for InlineChatEditorAffordance (line 123): Changed group from `'0_chat'` to `'0_inline'`
- **AskInChatAction** EditorContext menu (line 419): Changed group from `'1_chat'` to `'1_inline'`
- **AskInChatAction** InlineChatEditorAffordance menu (line 424): Changed group from `'0_chat'` to `'0_inline'`

#### `/home/user/vscode/src/vs/workbench/contrib/chat/browser/actions/chatContextActions.ts`
- **AttachFileToChatAction** InlineChatEditorAffordance menu (line 184): Changed group from `'0_chat'` to `'0_inline'`
- **AttachSelectionToChatAction** InlineChatEditorAffordance menu (line 324): Changed group from `'0_chat'` to `'0_inline'`

#### `/home/user/vscode/src/vs/workbench/test/browser/componentFixtures/editor/inlineChatAffordance.fixture.ts`
- **MenuRegistry.appendMenuItem** for InlineChatEditorAffordance test fixture (line 42): Changed group from `'0_chat'` to `'0_inline'`

## Menu Structure Impact

### EditorContext Menu
- Inline chat actions now appear under `'1_inline'` group instead of sharing `'1_chat'` with other chat operations
- This creates a clear visual separation between inline chat features and regular chat features

### InlineChatEditorAffordance Menu
- All inline chat affordance items now consistently use `'0_inline'` group
- This includes:
  - "Ask for Edits" (from inline chat actions)
  - "Add File to Chat" (from chat context actions)
  - "Add Selection to Chat" (from chat context actions)
  - Test fixture items

## Backward Compatibility
- These are internal menu group identifiers and do not affect the public API
- The changes are purely organizational and do not affect functionality
- All menu items remain accessible through the same context menus

## Verification Checklist
- ✅ All instances of `'1_chat'` in EditorContext inline chat menus replaced with `'1_inline'`
- ✅ All instances of `'0_chat'` in InlineChatEditorAffordance inline chat menus replaced with `'0_inline'`
- ✅ Chat-related context actions in InlineChatEditorAffordance updated
- ✅ Test fixtures updated to reflect new groups
- ✅ ChatEditorInlineMenu items retain their `'0_chat'` and `'2_chat'` groups (not inline-specific)
