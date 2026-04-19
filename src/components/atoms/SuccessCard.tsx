import { Result } from "antd";

interface SuccessCardProps {
  title: string;
  subtitle: string;
  onClose: () => void;
}

const SuccessCard = ({ title, subtitle }: SuccessCardProps) => (
  <Result
    status="success"
    title={title}
    subTitle={subtitle}
  />
);

export default SuccessCard;
