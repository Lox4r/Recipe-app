type Props = {
  title: string;
};

export default function PageHeading({ title }: Props) {
  return <h1 className="mb-6 text-3xl font-bold text-[#2F6B4F]">{title}</h1>;
}
