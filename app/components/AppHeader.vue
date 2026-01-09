<template>
  <nav class="w-full flex flex-col font-sans sticky top-0 z-[100]">
    <div class="hidden lg:flex flex-col">
      <div class="bg-[#d4a017] h-12 flex items-center">
        <div class="bg-black h-full flex items-center px-10 relative" style="clip-path: polygon(0 0, 100% 0, 85% 100%, 0% 100%);">
          <div class="text-4xl font-black italic tracking-tighter text-white pr-6 uppercase">Logo</div>
        </div>

        <div class="flex-1 flex justify-between items-center px-4">
          <div class="flex items-center gap-8">
            <div v-for="link in mainLinks" :key="link.name" class="relative group h-12 flex items-center">
              <button class="text-[11px] font-bold uppercase text-black hover:opacity-70 transition">
                {{ link.name }}
              </button>
              
              <div v-if="link.sub.length > 0" class="absolute top-full left-0 hidden group-hover:block w-48 z-50 pt-0">
                <div class="bg-white shadow-xl border-t-4 border-black py-1">
                  <div v-for="sub in link.sub" :key="sub" 
                       class="px-4 py-2 text-[11px] text-gray-800 hover:bg-gray-100 flex items-center gap-3 border-b border-gray-50 last:border-0 cursor-pointer font-bold">
                    <div class="w-2.5 h-2.5 rounded-full bg-gray-300"></div> 
                    {{ sub }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <button class="bg-white text-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase shadow-sm">Đăng Ký</button>
            <button class="bg-[#2a2d30] text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase shadow-sm">Đăng Nhập</button>
          </div>
        </div>
      </div>

      <div class="bg-black h-8 flex items-center px-4">
        <div class="flex items-center gap-8 ml-[180px]">
          <button v-for="cat in categories" :key="cat" class="flex items-center gap-2 group whitespace-nowrap">
             <div class="w-3.5 h-3.5 bg-[#d4a017] rounded-sm group-hover:scale-110 transition-transform"></div>
             <span class="text-[10px] font-bold text-[#d4a017] uppercase italic">{{ cat }}</span>
          </button>
        </div>
        <div class="ml-auto flex items-center gap-4">
          <div class="bg-white rounded-full px-2 py-0.5 flex items-center gap-1 border border-gray-200">
            <div class="w-3 h-3 bg-red-600 rounded-full"></div>
            <span class="text-[9px] font-bold text-black uppercase">Tiếng Việt</span>
          </div>
          <div class="w-10 h-5 bg-[#333] rounded-full border border-gray-700 relative">
            <div class="absolute right-1 top-1 w-3 h-3 bg-yellow-500 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="lg:hidden bg-black text-white px-4 py-3 flex items-center justify-between">
      <div class="text-2xl font-black italic uppercase">Logo</div>
      
      <button @click="isMenuOpen = !isMenuOpen" class="bg-[#d4a017] px-4 py-1.5 rounded-full text-black flex items-center gap-3">
        <span class="text-[10px] font-black uppercase">Menu</span>
        <div class="flex flex-col gap-1">
          <div class="w-4 h-0.5 bg-black"></div>
          <div class="w-4 h-0.5 bg-black"></div>
        </div>
      </button>

      <div v-if="isMenuOpen" class="fixed inset-0 bg-black/95 z-[110] p-6 flex flex-col">
        <div class="flex justify-between items-center mb-10">
          <span class="text-[#d4a017] text-xl font-black italic uppercase tracking-tighter">Menu</span>
          <button @click="isMenuOpen = false" class="text-white text-3xl">&times;</button>
        </div>

        <div class="flex-1 overflow-y-auto space-y-6">
          <div v-for="link in mainLinks" :key="link.name">
            <h3 class="text-gray-500 text-[10px] font-black uppercase mb-3 tracking-widest">{{ link.name }}</h3>
            <div v-if="link.sub.length" class="grid grid-cols-2 gap-2">
              <div v-for="sub in link.sub" :key="sub" class="bg-[#2a2d30] p-3 rounded text-[10px] font-bold">
                {{ sub }}
              </div>
            </div>
          </div>
        </div>

        <div class="pt-6 border-t border-gray-800 flex gap-2">
          <button class="flex-1 bg-[#d4a017] text-black py-3 rounded-lg font-black text-xs uppercase">Đăng Ký</button>
          <button class="flex-1 border border-white/20 text-white py-3 rounded-lg font-black text-xs uppercase">Đăng Nhập</button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const isMenuOpen = ref(false)

const mainLinks = [
  { name: 'Lịch Trực Tiếp', sub: ['Bóng Đá', 'Đua Xe', 'Bóng Rổ', 'E-Sports', 'Casino'] },
  { name: 'Lịch Thi Đấu', sub: ['Ngoại Hạng Anh', 'La Liga', 'Serie A'] },
  { name: 'Tỷ Lệ Kèo', sub: ['Kèo Châu Á', 'Kèo Châu Âu', 'Tài Xỉu'] },
  { name: 'Kết Quả', sub: ['Hôm Nay', 'Hôm Qua'] },
  { name: 'Phòng Chat', sub: [] },
  { name: 'Tin Tức', sub: [] },
]

const categories = ['Bảng Tin', 'Reels', 'Highlight', 'Tip Kèo', 'Phim Ảnh', 'Truyện Tranh']
</script>