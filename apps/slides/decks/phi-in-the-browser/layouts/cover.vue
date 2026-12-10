<template>
  <div class="slidev-layout ms-cover">
    <div class="ms-title-card">
      <slot />
      <hr />
      <div class="ms-presenter">
        <span class="avatar">
          <img src="/profile.jpg" alt="" />
          <i class="dot" />
        </span>
        <span class="who">
          <b>Nicolas Molina</b>
          <small>@nicobytes</small>
        </span>
      </div>
    </div>
  </div>
</template>
