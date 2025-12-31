import Link from "next/link";

const OffcanvasMenuItem = ({ item }) => {
  return (
    <li className="offcanvas__sub_menu_li">
      <Link
        href={item.link || "#"}
        className="offcanvas__sub_menu_item"
      >
        {item.title}
      </Link>

      {item.children && item.children.length > 0 && (
        <ul className="offcanvas__sub_menu">
          {item.children.map((child, index) => (
            <OffcanvasMenuItem key={index} item={child} />
          ))}
        </ul>
      )}
    </li>
  );
};

export default OffcanvasMenuItem;
