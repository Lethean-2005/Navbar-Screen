<template>
  <main class="max-w-[1400px] mx-auto p-8">
    <div v-if="error" class="text-red-500 mb-4 font-mono text-sm">
      Error loading data: {{ error.message }}
    </div>

    <div class="mb-10 border-l-4 border-[#d4a017] pl-4">
      <h1 class="text-3xl font-black uppercase italic tracking-tighter text-white">DASHBOARD</h1>
      <p class="text-gray-500 text-xs italic">Last updated: {{ time }}</p>
    </div>

    <div v-if="matches" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="match in matches" :key="match.id" 
           class="bg-[#1e2124] border border-gray-800 rounded-2xl p-6 hover:border-[#d4a017]/50 transition-all">
        
        <div class="flex justify-between items-start mb-6">
          <div class="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
            {{ match.source }} <span class="mx-1 text-gray-700">|</span> HTML_Parser
          </div>
          <div v-if="match.isLive" class="bg-red-600 text-[10px] px-2 py-0.5 rounded-sm font-black flex items-center gap-1 shadow-lg">
            <span class="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span> LIVE
          </div>
        </div>

        <div class="space-y-1 mb-8">
          <h2 class="text-2xl font-black italic uppercase text-white leading-none tracking-tight">{{ match.homeTeam }}</h2>
          <h2 class="text-2xl font-black italic uppercase text-white leading-none tracking-tight">{{ match.awayTeam }}</h2>
          <p class="text-xs text-[#d4a017] font-black uppercase mt-3 italic tracking-wider">{{ match.category }}</p>
        </div>

        <div class="flex justify-between items-end border-t border-gray-800 pt-5">
          <span class="text-gray-500 text-[10px] font-black italic uppercase tracking-widest">Odds</span>
          <span class="text-[#d4a017] text-3xl font-black tracking-tighter leading-none">{{ match.odds }}</span>
        </div>
      </div>
    </div>

    <div v-else-if="pending" class="flex justify-center py-20">
      <div class="animate-pulse text-[#d4a017] font-black italic uppercase tracking-widest">Crawling Data...</div>
    </div>
  </main>
</template>
<script setup lang="ts">
interface SportMatch {
  id: number; 
  homeTeam: string; 
  awayTeam: string; 
  category: string;
  odds: string | number; 
  source: string; 
  isLive: boolean;
}
const { data: matches, pending, error } = await useFetch<SportMatch[]>('/api/sports-data')

const time = new Date().toLocaleTimeString('en-US', { 
  hour: 'numeric', 
  minute: '2-digit', 
  second: '2-digit' 
})
</script>

