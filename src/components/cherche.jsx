import { FaSearch } from 'react-icons/fa';

const SearchInput = () => {
  return (
    <div className="flex items-center border border-blue-custom rounded-lg overflow-hidden" style={{width:'21vw', float:'right', margin:'20px', marginTop:'-50px', marginRight:'1vw'}}>
      <div className="p-2 bg-gray-200 dark:bg-gray-700">
        <FaSearch className="text-gray-500 dark:text-white" />
      </div>
      <input
        type="text"
        placeholder="Recherche utilisateur"
        className="p-2 w-full text-gray-800 dark:text-white bg-transparent outline-none"
      />
    </div>
  );
};

export default SearchInput;
