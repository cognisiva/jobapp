export default function Filters({ setType, setCategory }) {
  return (
    <div className="flex gap-3 mb-4">

      <select
        className="p-2 border rounded"
        
onChange={(e) => setType(e.target.value)}>
  <option value="All">All Types</option>
  <option value="fulltime">Full-time</option>
  <option value="parttime">Part-time</option>
  <option value="contract">Contract</option>
  <option value="freelance">Freelance</option>
</select>


      <select
        className="p-2 border rounded"
        
onChange={(e) => setCategory(e.target.value)}>
  <option value="All">All Categories</option>
  <option value="software development">Engineering</option>
  <option value="artificial intelligence">Artificial Intelligence</option>
  <option value="marketing">Marketing</option>
  <option value="sales">Sales</option>
  <option value="writing">Writing</option>
</select>


    </div>
  );
}