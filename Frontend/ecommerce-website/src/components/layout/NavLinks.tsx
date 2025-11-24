import { Link } from "react-router-dom";

export const NavLinks = () => {
  const links = [
    { name: "Home", to: "/" },
    { name: "Products", to: "/products" },
    { name: "About", to: "/about" },
    { name: "My Orders", to: "/orders" },
  ];

  return (
    <ul className="flex items-center space-x-6">
      {links.map((link) => (
        <li key={link.to}>
          <Link
            to={link.to}
            className="text-sm font-medium text-muted-foreground hover:text-primary"
          >
            {link.name}
          </Link>
        </li>
      ))}
    </ul>
  );
};
