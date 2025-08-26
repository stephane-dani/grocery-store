type Props = {
  message: string;
};

const ErrorMessage = ({ message }: Props) => {
  return (
    <div className="p-4 w-3xl mt-10 rounded-lg bg-red-100 text-red-800 border border-red-300">
      {message}
    </div>
  );
};

export default ErrorMessage;
