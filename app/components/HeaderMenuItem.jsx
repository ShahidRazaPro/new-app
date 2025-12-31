import Link from "next/link";

const HeaderMenuItem = ({ item, level = 1 }) => {
  const hasChildren = item.children && item.children.length > 0;

  return (
    <li>
      <Link href={item.link || "#"}>
        {item.title}

        {hasChildren && (
          <i
            className={
              level === 1
                ? "fi fi-ss-angle-small-down"
                : "fi fi-ss-angle-small-right"
            }
          />
        )}
      </Link>

      {hasChildren && (
        <ul className={level === 1 ? "sub-menu" : "sub-menu third-menu"}>
          {item.children.map((child, index) => (
            <HeaderMenuItem
              key={index}
              item={child}
              level={level + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

export default HeaderMenuItem;
