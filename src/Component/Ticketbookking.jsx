import React, { useState } from 'react'

const Ticketbookking = () => {
  const  [selectedSeat,setSelectedSeat] =useState([])
  const [booked, setBooked] = useState([])

    const categorySeat={
        Regular:{row:["A", "B"],price:150,color:"rgb(223,223,223)"},
        Premium:{row:["C", "D", "E"], price:200,color:"lightSkyblue"},
        VIP:{row:["F", "G", "H"], price:300,color:"gold"}
    };

    const cinemaSeat =Array.from({length:12});

    const selectSeat=(seatId) =>{
      if(selectedSeat.includes(seatId)){
        let filterData =selectedSeat.filter((curVal,i)=>{
          return curVal !==seatId
        });
        setSelectedSeat(filterData);
        return;
      }
      console.log(seatId);
      setSelectedSeat((prev) => [...prev,seatId])
    }
    
    const totalPrice =selectedSeat.reduce((sum,curVal)=>{
      console.log(curVal);
      const category =curVal[0];
      const isExit = Object.values(categorySeat).filter((curVal)=>{
        
        return curVal.row.includes(category)
      })
        console.log("isE", isExit);
        return sum + (isExit ? isExit[0].price : 0)
        
        

      
      
    },0)

    const bookSeat=()=>{
      if(selectedSeat.length===0){
        alert("First select seat");
        return;
      };
      setBooked((prev)=>[...prev,...selectedSeat])
      setSelectedSeat([])
    }
    
  return (
    <div>
      <div className='container'>
        <div className='screen'></div>
        <div style={{textAlign:"center"}}>Screen</div>
        <div>
            {Object.entries(categorySeat).map(
                ([category,{row,price,color}])=>{
                    return row.map((row,index) =>{
                        return (
                       <div key={row} className='seats'>
                        <span>{row}</span>
                          <div className='btn-parent'>
                        {cinemaSeat.map((_,index)=>{
                          const seatId=row+(index+1)
                            const seat=index+1
                            const isSelected =selectedSeat.includes(seatId);
                            const isBooked = booked.includes(seatId);
                            return(
                                
                                   <button disabled={isBooked} style={{ backgroundColor:isBooked ? "red" :isSelected ? "rgb(56,254,56)" :color }}
                                       key={`${row}-${seat}`} 
                                       
                                       onClick={()=>selectSeat(seatId)}
                                         >
                                                {seat}
                                        </button>
                                
                            );
                        })}
                        </div>
                      
                       </div>
                        );
                    });
                
            }
            )}
        </div>
        <div className='price-indicator'>
            {Object.entries(categorySeat).map((curValue)=>{
                // console.log(curValue)
                const category=curValue[0]
                return(
                    <div key={category} style={{display:"flex", alignItems:'center',gap:"0.2em"}}>
                     <div className='price-color' style={{ backgroundColor: curValue[1].color }}></div>
                       <div>{`${category} (${curValue[1].price})`}</div>


                    </div>
                )
                
            })}

              <div key="booked" style={{display:"flex", alignItems:'center',gap:"0.2em"}}>
                     <div className='price-color' style={{ backgroundColor: 'red'}}></div>
                       <div>Booked</div>


                    </div>
        </div>
        <div>
          {selectedSeat.length > 0 ? 
          <div className='seat-details'>
            <div>Selected Seat : {selectedSeat.join(", ")}</div>
            <div>No. of Seat : {selectedSeat.length}</div>
            <div>Price:{totalPrice}</div>
          </div>
          : "No Seat Selected"}
        </div>
        <div className='ss'>
            <button className='book-seat' onClick={bookSeat}>Book Seat</button>
        </div>
      </div>
    </div>
    
  )
}

export default Ticketbookking
