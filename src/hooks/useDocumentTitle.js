import { useEffect } from "react";

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · News Monkey` : "News Monkey";
  }, [title]);
}
