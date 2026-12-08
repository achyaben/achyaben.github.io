<template>
  <span class="santa-hat" aria-hidden="true"></span>
</template>

<style scoped>
.santa-hat {
  position: absolute;
  top: -0.65rem;
  left: var(--santa-hat-left, 0.3rem);
  width: 1.2rem;
  height: 1.05rem;
  border-bottom: 0.25rem solid #fff;
  border-radius: 0 0 0.2rem 0.2rem;
  transform: rotate(-22deg);
  filter: drop-shadow(0 1px 1px #0005);
}

.santa-hat::before,
.santa-hat::after {
  position: absolute;
  content: '';
}

.santa-hat::before {
  inset: 0;
  background: #db3847;
  clip-path: polygon(0 100%, 28% 36%, 49% 10%, 72% 5%, 100% 28%, 72% 53%, 86% 100%);
}

.santa-hat::after {
  top: 0.08rem;
  right: -0.08rem;
  width: 0.27rem;
  height: 0.27rem;
  border-radius: 50%;
  background: #fff;
}
</style>
