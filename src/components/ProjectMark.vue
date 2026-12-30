<template>
  <svg class="project-mark" viewBox="0 0 80 80" fill="none" stroke="currentColor"
    stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <g v-if="motif === 'gomoku'">
      <path class="guides" d="M16 6V74M32 6V74M48 6V74M64 6V74M6 16H74M6 32H74M6 48H74M6 64H74" />
      <path stroke-dasharray="2 4" d="M8 72 72 8" />
      <circle cx="16" cy="48" r="6.5" class="paper" />
      <circle cx="48" cy="16" r="6.5" class="paper" />
      <circle cx="32" cy="48" r="6.5" class="solid" />
      <circle cx="48" cy="32" r="6.5" class="solid" />
      <circle cx="64" cy="16" r="6.5" class="accent" />
    </g>
    <g v-else-if="motif === 'synapse'">
      <circle cx="40" cy="40" r="33" class="guides" stroke-dasharray="1 5" />
      <path d="M11 33 29 13 43 39 11 33 27 66 43 39 66 23 29 13M27 66 61 60 43 39M61 60 66 23" />
      <g class="paper">
        <circle cx="11" cy="33" r="4" /><circle cx="29" cy="13" r="5" />
        <circle cx="66" cy="23" r="4" /><circle cx="61" cy="60" r="5" />
      </g>
      <circle cx="27" cy="66" r="5" class="solid" />
      <circle cx="43" cy="39" r="8" class="accent" />
    </g>
    <g v-else-if="motif === 'chat'">
      <path class="guides" d="M6 18H74M6 60H74M18 6V74M62 6V74" />
      <path d="M17 13H45A9 9 0 0 1 54 22V35A9 9 0 0 1 45 44H28L15 54V44A9 9 0 0 1 8 35V22A9 9 0 0 1 17 13Z" />
      <path d="M19 24H43M19 31H26" />
      <path class="paper" d="M39 32H63A9 9 0 0 1 72 41V51A9 9 0 0 1 63 60V69L51 60H39A9 9 0 0 1 30 51V41A9 9 0 0 1 39 32Z" />
      <path class="accent" d="M51 36Q52 45 62 46Q52 47 51 56Q50 47 40 46Q50 45 51 36Z" />
    </g>
    <g v-else-if="motif === 'orbit'">
      <circle class="guides" cx="40" cy="40" r="32" stroke-dasharray="2 4" />
      <ellipse cx="40" cy="40" rx="37" ry="13" transform="rotate(-32 40 40)" />
      <ellipse cx="40" cy="40" rx="30" ry="12" transform="rotate(59 40 40)" />
      <path class="accent" d="M40 20Q41 39 59 40Q41 41 40 60Q39 41 21 40Q39 39 40 20Z" />
      <circle cx="65" cy="19" r="4" class="solid" />
    </g>
    <g v-else-if="motif === 'river'">
      <circle cx="41" cy="39" r="32" class="guides" />
      <circle cx="53" cy="22" r="8" class="accent" />
      <path d="M6 48 22 28 31 37 43 19 59 43 65 36 75 48M18 49 31 37M31 47 40 33 44 40" />
      <path d="M9 52H53C75 52 27 55 27 59S65 60 53 65L40 72M57 56H70M14 58H20" />
    </g>
    <g v-else-if="motif === 'pages'">
      <path class="guides" d="M5 40H75M40 4V76" stroke-dasharray="2 4" />
      <path d="M8 52 40 69 72 52M8 40 40 57 72 40" />
      <path class="paper" d="M8 28 40 11 72 28 40 45Z" />
      <path d="M18 23 50 40M30 29 50 19" />
      <path class="accent" d="M37 32 53 24 61 28 45 36Z" />
    </g>
    <g v-else-if="motif === 'pixel'" stroke-linejoin="miter">
      <path class="guides" d="M10 24H70M10 40H70M10 56H70M24 10V70M40 10V70M56 10V70" />
      <path class="paper" d="M12 14H20V22H28V30H52V22H60V14H68V38H62V46H68V58H60V65H20V58H12V46H18V38H12Z" />
      <path class="solid" d="M24 40H30V48H24ZM50 40H56V48H50Z" />
      <path d="M34 52V55H46V52" /><path class="accent" d="M37 10H43V15H48V21H43V26H37V21H32V15H37Z" />
    </g>
    <g v-else-if="motif === 'terminal'">
      <rect x="7" y="14" width="66" height="52" rx="5" />
      <path d="M7 26H73M15 20H16M22 20H23M29 20H30M17 37 28 46 17 55M34 55H46" />
      <path class="accent" d="M53 36H61V55H53Z" />
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ motif: string }>()
</script>

<style scoped>
.project-mark { color: var(--card-accent); }
.guides { opacity: .4; stroke-width: 1.2; }
.paper { fill: var(--card-paper); }
.solid { fill: currentColor; }
.accent { fill: var(--mark-ink); stroke: var(--mark-ink); }
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .accent { transform-box: fill-box; transform-origin: center; transition: transform .3s ease; }
  .project-mark:hover .accent { transform: scale(1.2); }
}
</style>
