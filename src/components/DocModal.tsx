import { Modal, Button } from "antd";
import { Doc } from "@/types";

type Props = {
  open: boolean;
  onClose: () => void;
  doc: Doc | null;
};

export default function DocModal({ open, onClose, doc }: Props) {
  if (!doc) return null;

  const handleAnalyze = () => {
    alert("Анализ выполнен (mock)");
  };

  return (
    <Modal open={open} onCancel={onClose} footer={null}>
      <h2>{doc.fileName}</h2>
      <p><b>Версия:</b> {doc.version}</p>
      <p><b>Размер:</b> {doc.size}</p>
      <p><b>Дата загрузки:</b> {doc.uploadedAt}</p>
      <p><b>Описание:</b> {doc.body}</p>

      <Button type="primary" onClick={handleAnalyze}>
        Проанализировать
      </Button>
    </Modal>
  );
}
