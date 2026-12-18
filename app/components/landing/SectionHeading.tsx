interface SectionHeadingProps {
  title: string;
  description?: string;
}

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div data-reveal className="text-center">
      <h2 className="mx-auto max-w-[583px] text-[38px] font-medium leading-[1.1] tracking-[-1.9px]">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-2.5 max-w-[583px] text-[16px] font-medium leading-[23px] tracking-[-0.8px] text-ink/40">
          {description}
        </p>
      )}
    </div>
  );
}
