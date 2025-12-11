import { Table, Button } from "antd";
import { Doc } from "@/types";


type Props = {
  docs: Doc[];
  onOpen: (doc: Doc) => void;
};

export default function DocsTable({ docs, onOpen }: Props) {
  const columns = [
    { title: "Название файла", dataIndex: "fileName", key: "fileName" },
    { title: "Версия", dataIndex: "version", key: "version" },
    { title: "Размер", dataIndex: "size", key: "size" },
    { title: "Дата загрузки", dataIndex: "uploadedAt", key: "uploadedAt" },
    {
      title: "Подробнее",
      key: "action",
      render: (_: any, doc: Doc) => (
        <button style={{ padding: "6px 12px" }} onClick={() => onOpen(doc)}>Открыть</button>
      ),
    },
  ];

  return <Table dataSource={docs} columns={columns} rowKey="id" />
}
