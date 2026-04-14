export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  company: { name: string };
  phone: string;
  website: string;
};

export type Users = {
  user: User;
};

export type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  loading?: boolean;
};
