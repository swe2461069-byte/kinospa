import { escapeHtml } from "../fn/format.js";
import { t } from "../i18n/i18n.js";

export const movieSettingGroups = [
  {
    groupName: "sidebar.movieStats",
    items: [
      { value: "ratings", label: "sidebar.ratings", checked: true },
      { value: "box_office", label: "sidebar.box_office", checked: true },
    ],
  },
  {
    groupName: "sidebar.extraInfos",
    items: [
      { value: "production_info", label: "sidebar.production_info", checked: false },
      { value: "cast_crew", label: "sidebar.cast_crew", checked: false },
      { value: "description", label: "sidebar.description", checked: true },
      { value: "images", label: "sidebar.images", checked: true },
    ],
  },
];

function renderSettingGroup(group) {
  return `
    <li>
      <a class="app-toggle-sublist has-text-weight-semibold" href="#" role="button">
        <span>${escapeHtml(t(group.groupName))}</span>
      </a>
      <ul class="app-sublist">
        ${group.items
          .map(
            (item) => `
              <li>
                <label class="app-sublist-item">
                  <input type="checkbox" name="category" value="${escapeHtml(item.value)}" ${item.checked ? "checked" : ""}>
                  <span><i class="fas fa-check-square mr-1"></i> ${escapeHtml(t(item.label))}</span>
                </label>
              </li>
            `,
          )
          .join("")}
      </ul>
    </li>
  `;
}

export function renderSearchSettings() {
  return `
    <p class="menu-label app-menu-label"><i class="fas fa-sliders mr-1"></i> ${t("sidebar.searchSettings")}:</p>
    <ul class="menu-list">
      ${movieSettingGroups.map(renderSettingGroup).join("")}
    </ul>
  `;
}
