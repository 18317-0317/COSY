# COSY Design System and Screen Reference

## Visual system

- Primary purple `#9B5CF2`; secondary purple `#8D44F2`; accent yellow `#D9B504`.
- Character/illustration pink `#F27ECA`; sparing deep plum `#651335`.
- Background `#F8F7FC`; surface `#FFFFFF`; primary text `#242126`; secondary text `#6F6A75`.
- The direction is calm, minimal, premium, and mobile-first. Interior photography is the visual focus; use generous whitespace, rounded cards, subtle shadows, consistent outline icons, and accessible text contrast.
- Treat these tokens and the matching screenshots in `Design References` as the visual source of truth. Do not introduce brand colours or unrelated visual patterns.

## Shared component rules

- Reuse the app shell, top bar/back control, bottom navigation, primary/secondary/destructive buttons, cards, input fields, chips, image tiles, bottom sheets, modals, and accordion rows.
- Preserve clear selected states (purple border/check/chip), disabled states, errors, empty states, loading states, success feedback, and confirmation before destructive actions.
- Motion should be brief and subtle: screen/content transitions, selected-state feedback, sheets, and accordions. Respect reduced-motion preferences.
- Layouts must adapt cleanly from narrow phone widths to desktop without changing information hierarchy or the four-item navigation.

## Navigation and connected flows

- The only persistent bottom-navigation items are **Home**, **Projects**, **Explore**, and **Settings**, in that order.
- Design-first flow: Home → choose room → room setup → choose up to two styles → recommendation → project workspace.
- Furniture-first flow: Explore → room/category/catalogue → product detail → choose/create project sheet → added feedback → selected project workspace.
- Workspace provides furniture, recommendation, and the camera/AR entry point. Camera preview, simulated placement, and capability-tested genuine AR must use distinct truthful wording.

## Figma reference map

- `00-splash-welcome.png`: welcome/splash; `01-home.png`: Home; `02-create-design-choose-room.png`, `03-create-design-room-setup.png`, `04-create-design-choose-style.png`: one three-step creation flow; `05-projects.png`: Projects.
- `06-camera-permission.png`: pre-camera permission; `07-ar-view.png`: primary AR/camera view; `08-ar-view-placement-message.png`: placed-message state of that same view; `09-gesture-controls.png`: gesture-help sheet; `10-project-workspace.png`: workspace; `11-ai-recommendation.png`: recommendation.
- `12-explore-home.png`: Explore landing; `13-explore-room-category.png`: room category; `14-furniture-categories.png`: product listing; `15-furniture-product-detail.png`: detail; `16-furniture-add-to-project.png`: project-picker sheet; `17-furniture-added-success.png`: added-success state.
- `18-settings.png`: Settings; `19-settings-gesture-preferences.png`: gesture-help/preferences sheet; `20-help-support-default.png` through `25-help-support-question-6-expanded.png`: one Help & Support accordion; `26-clear-projects-confirmation.png`: clear-local-projects confirmation modal.

## Interaction-specific requirements

- Help & Support is one accordion component. Its default state follows `20-help-support-default.png`: **“How do I create a design?” is expanded**. `21` through `25` show the alternate single-expanded states for questions 2 through 6. Keep one answer open at a time.
- Room measurements use metres and concise validation. Style selection permits no more than two styles.
- Furniture selection, add-to-project, save, and placement actions must visibly update shared project data and provide success feedback.
- Camera permission must explain why access is requested and provide a non-camera exit path. Gesture controls must always have touch alternatives.
- Clearing local projects is destructive: present the `26` confirmation state and only erase saved data after explicit confirmation.

## Visual implementation and refinement

- Use the provided PNGs as the visual reference for the corresponding screen, including spacing, proportions, image placement, typography hierarchy, and component alignment.
- Treat the existing Figma design as the baseline. Do not redesign an entire screen when asked to adjust one component.
- Keep shared components visually consistent while preserving screen-specific layouts and states.
- Use the established COSY palette with restraint. Purple is the primary brand and interaction colour; yellow is a selective accent, not a competing primary colour.
- Use real interior and furniture imagery where available. Avoid replacing the established visual direction with generic gradients, emoji, or unrelated decorative elements.
- For animations, prioritise clear feedback and smooth interaction over visual effects. Respect reduced-motion preferences.
- If a screenshot does not establish a design detail, follow the existing design system and identify significant assumptions instead of inventing a new visual direction.
