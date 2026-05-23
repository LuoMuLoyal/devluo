<script setup lang="ts">
const route = useRoute()

const value = route.query.node
const target = value === 'question' || value === 'hide' || value === 'manual'
  ? `/contact/${value}`
  : '/contact/manual'

await navigateTo(target, {
  redirectCode: 301,
})
</script>
