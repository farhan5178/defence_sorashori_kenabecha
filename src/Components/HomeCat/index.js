import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/navigation'
import { Navigation } from 'swiper/modules';
import React from "react";
import { useState } from 'react';   


const HomeCat = () => {

    const [itemBg, setItemBg] = useState([
        '#fffceb',
        '#ecffec',
        '#feefea',
        '#fff3eb',
        '#fff3ff',
        '#f2fce4',
        '#feefea',
        '#fffceb',
        '#feefea',
        '#ecffec',
        '#feefea',
        '#fff3eb',
        '#fff3ff',
        '#f2fce4',
        '#feefea',
        '#fffceb',
        '#feefea',
        '#ecffec'
    ]);

    return (
        <section className="homeCat">
            <div className="container">
                <h3 class='mb-3 hd '>জনপ্রিয় ক্যাটাগরি</h3>
              
                <Swiper

                    slidesPerView={10}
                    spaceBetween={8}
                    pagination={{ clickable: true }}
                    slidesPerGroup={3}
                    navigation={true}   // ✅ এই লাইনটা add করো
                    modules={[Navigation]}
                    className="mySwiper"
                >
                    {
                        itemBg.map((bg, index) => {
                            return (
                                <SwiperSlide>
                                    <div className='item text-center cursor' style={{ background: bg }}>

                                        <img src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-14.png" alt="cat" />
                                        <h6 className="mt-2">ফ্রোজেন ফুড</h6>

                                    </div>
                                </SwiperSlide>
                            )


                        } )
                    }
                   

                </Swiper>
            </div>

        </section>
    )
}
export default HomeCat;