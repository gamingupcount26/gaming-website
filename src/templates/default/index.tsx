import type { BlogTemplate } from "@/core/contracts";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import DefaultHome from "./Home";
import DefaultBlog from "./Blog";
import DefaultArticle from "./Article";
import DefaultCategory from "./Category";
import DefaultAuthor from "./Author";
import DefaultSearch from "./Search";

export const defaultTemplate: BlogTemplate = {
  id: "default",
  name: "Default",
  description: "The current Upcount Online design — monochrome editorial with oversized type and motion.",
  Header,
  Footer,
  Home: DefaultHome,
  Blog: DefaultBlog,
  Article: DefaultArticle,
  Category: DefaultCategory,
  Author: DefaultAuthor,
  Search: DefaultSearch,
};

export default defaultTemplate;
