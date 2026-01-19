import { Icon } from "@iconify/react"

export const CraftingMoments = () => {
    return (
        <>
            <section className='h-auto text-black grid grid-cols-2 px-30'>
                <div className="py-10 px-10">
                    <div>
                        <span className="font-bold tracking-wider text-sm uppercase">est. 2024</span>
                        <h1 className="text-espresso text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-[-0.033em]">Crafting <br />Momentes, <br />
                            <span className="text-primary italic">One Cup at a Time</span>
                        </h1>
                        <p className="text-[#717a74] dark:text-gray-400 text-lg md:text-xl font-normal leading-relaxed max-w-125 py-5">Artisan roasted beans, brewed with intention in the heart of the city. Experience the art of slow coffee.</p>
                        <div className="flex flex-wrap gap-4 mt-4">
                            <button className="flex min-w-35 cursor-pointer items-center justify-center rounded-full h-12 px-8 bg-primary hover:bg-primary-hover text-white text-base font-bold transition-all shadow-soft hover:shadow-hover hover:-translate-y-0.5">View Menu</button>
                            <button className="flex min-w-35 cursor-pointer items-center justify-center rounded-full h-12 px-8 bg-white border border-[#dfe2e0] hover:border-primary text-espresso text-base font-bold transition-all hover:bg-[#fbfaf8] dark:bg-transparent  dark:border-gray-600 dark:hover:border-primary">Shop Beans</button>
                        </div>
                    </div>
                </div>
                <div className="flex-1 order-1 md:order-2 h-100 md:h-full relative rounded-2xl md:rounded-4xl overflow-hidden group ">
                    <div className='absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Close up of a barista pouring intricate latte art into a ceramic cup with moody lighting' style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCyZ9c8F33m58Y8zCy3M_MQCJSGZIR-R3Ho5eFF6jxpf18V7Iq8-561z1551d0_jpL1NocitvWcV_G_kOWh7k2rEvgxTH4-tTfUliKkvhctByq46hnZrfZC4biM653LXqqwFaQkRXaUFCgYfXq46O0lbm6ACF6xT9rnV9gb6j6xiL8jbMIYMfSLnj4yGbB7dLG8tSXGRqoZv3AevKsZAaZOllG5yVaFDUhaNsgs7XA3CUBsTenzU6oTFkpk1g538E2MI9N1yNqN2z4')" }}>

                    </div>
                    <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    
                    <div class="absolute bottom-6 left-6 right-6 md:right-auto bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20">
                        <div class="flex items-center gap-3">
                            <div class="bg-terracotta/10 p-2 rounded-full text-terracotta">
                                <Icon icon="material-symbols:award-star" width="24" height="24" />
                            </div>
                            <div>
                                <p class="text-xs font-bold text-terracotta uppercase tracking-wide">Award Winning</p>
                                <p class="text-sm font-semibold text-espresso">Best Roast 2024</p>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
        </>
    )
}