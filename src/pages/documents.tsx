import React from "react";
import { mapPostsToDocs } from "@/utils/mapPostsToDocs";
import { Doc } from "@/types";
import DocsTable from "@/components/DocsTable";
import DocModal from "@/components/DocModal";

export default function DocumentsTestPage() {
  const [docs, setDocs] = React.useState<Doc[] | null>(null)
  const [err, setErr] = React.useState<string | null>(null)
  const [open, setOpen] = React.useState(false);

  const [selectedDoc, setSelectedDoc] = React.useState<Doc | null>(null)

  const handleOpen = (doc: Doc) => {
    setSelectedDoc(doc);
    setOpen(true);
  };
  React.useEffect(() => {
    async function load() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) throw new Error("network");
        const posts = await res.json();
        const mapped = mapPostsToDocs(posts);
        setDocs(mapped);
        console.log("mapped docs:", mapped);
      } catch (e: any) {
        setErr(String(e?.message || e));
      }
    }
    load();
  }, []);

  if (err) return <div>Ошибка: {err}</div>;
  if (!docs) return <div>Загрузка...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Документы</h1>
      <DocsTable docs={docs} onOpen={handleOpen}/>
      <DocModal open={open} onClose={() => setOpen(false)} doc={selectedDoc} />
    </div>
  );
}
