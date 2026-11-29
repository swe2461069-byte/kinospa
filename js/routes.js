import { renderOverviewPage } from "./pages/overviewPage.js";
import { renderSearchPage } from "./pages/searchPage.js";
import { renderCalculatorPage } from "./pages/calculatorPage.js";
import { renderContactPage } from "./pages/contactPage.js";
import { renderAnalyticsPage } from "./pages/analyticsPage.js";

export const routes = {
  "#/overview": renderOverviewPage,
  "#/search": renderSearchPage,
  "#/analytics": renderAnalyticsPage,
  "#/calculator": renderCalculatorPage,
  "#/contact": renderContactPage,
};
