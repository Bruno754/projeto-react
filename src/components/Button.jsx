function Button(props) {
  return (
    <button {...props} className="bg-slate-300 text-gray-600 p-2 rounded-md">
      {props.children}
    </button>
  );
}

export default Button;
