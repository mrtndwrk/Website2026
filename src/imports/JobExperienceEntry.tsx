function Heading() {
  return (
    <div className="relative shrink-0" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative">
        <p className="css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[24px] not-italic relative shrink-0 text-[#171717] text-[16px] tracking-[-0.3125px]">Customer Support Engineer</p>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative">
        <p className="css-ew64yg font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#595959] text-[14px] tracking-[-0.1504px]">11/2022 - 08/2023</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading />
      <Text />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Paragraph">
      <p className="css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#4934eb] text-[14px] tracking-[-0.1504px]">New Work SE</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[48px] items-start relative shrink-0 w-full" data-name="Container">
      <Container />
      <Paragraph />
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="List">
      <ul className="block font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#404040] text-[14px] tracking-[-0.1504px] w-full">
        <li className="css-4hzbpn mb-[12px] ms-[21px]">
          <span className="leading-[20px]">Designed and Developed templates using HTML, CSS, and PHP for B2B SAAS clients</span>
        </li>
        <li className="css-4hzbpn mb-[12px] ms-[21px]">
          <span className="leading-[20px]">Resolved diverse technical issues faced by customers with efficient problem-solving</span>
        </li>
        <li className="css-4hzbpn mb-[12px] ms-[21px]">
          <span className="leading-[20px]">Optimized and streamlined the customer support workflow for better efficiency</span>
        </li>
        <li className="css-4hzbpn ms-[21px]">
          <span className="leading-[20px]">Increased customer satisfaction through high-quality support and effective issue resolution</span>
        </li>
      </ul>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bg-[#4f39f6] left-[-41.3px] rounded-[16777200px] size-[16px] top-[4px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-4 border-[#f5f5f5] border-solid inset-0 pointer-events-none rounded-[16777200px]" />
    </div>
  );
}

export default function JobExperienceEntry() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end relative size-full" data-name="Job Experience Entry">
      <Container1 />
      <List />
      <Container2 />
    </div>
  );
}