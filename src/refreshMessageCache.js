export const refreshMessageCache = async (queryClient) => {
  await queryClient.cancelQueries({ queryKey: ['messages'] })
  await queryClient.invalidateQueries({ queryKey: ['messages'] })
}
