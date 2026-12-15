/*
                                Arrays
                Goal	                    Pattern
                Add	                        [...arr, item]
                Remove	                    arr.filter(x => x.id !== id)
                Update one item	            arr.map(x => x.id === id ? { ...x, qty: 5 } : x)
                Insert at index	            [...arr.slice(0, i), item, ...arr.slice(i)]
                Sort without mutating	    [...arr].sort(...)
*/

