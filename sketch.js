// TECHNOMAGI vs EGREGORES - Audio Reactive Sigil Grid
// 508 unique sigils in constantly evolving, chaotic grid

let sigilURLs = [
  "https://cdn.midjourney.com/e34eb59f-f621-4fe1-8e74-dbc5cd65cf94/0_1.png",
  "https://cdn.midjourney.com/e34eb59f-f621-4fe1-8e74-dbc5cd65cf94/0_2.png",
  "https://cdn.midjourney.com/e34eb59f-f621-4fe1-8e74-dbc5cd65cf94/0_3.png",
  "https://cdn.midjourney.com/2ad3a18f-d10e-453d-9ad7-4756375d95ab/0_0.png",
  "https://cdn.midjourney.com/2ad3a18f-d10e-453d-9ad7-4756375d95ab/0_2.png",
  "https://cdn.midjourney.com/2ad3a18f-d10e-453d-9ad7-4756375d95ab/0_3.png",
  "https://cdn.midjourney.com/f7d6ad3c-547a-4b48-a87a-ccefda69bd3d/0_0.png",
  "https://cdn.midjourney.com/f7d6ad3c-547a-4b48-a87a-ccefda69bd3d/0_2.png",
  "https://cdn.midjourney.com/f7d6ad3c-547a-4b48-a87a-ccefda69bd3d/0_3.png",
  "https://cdn.midjourney.com/ca188b82-f14a-4aa7-b50e-628aa4c84607/0_0.png",
  "https://cdn.midjourney.com/ca188b82-f14a-4aa7-b50e-628aa4c84607/0_1.png",
  "https://cdn.midjourney.com/ca188b82-f14a-4aa7-b50e-628aa4c84607/0_2.png",
  "https://cdn.midjourney.com/f5adf282-7137-4e59-9e71-0c109ac2220e/0_0.png",
  "https://cdn.midjourney.com/ca188b82-f14a-4aa7-b50e-628aa4c84607/0_3.png",
  "https://cdn.midjourney.com/f5adf282-7137-4e59-9e71-0c109ac2220e/0_1.png",
  "https://cdn.midjourney.com/f5adf282-7137-4e59-9e71-0c109ac2220e/0_2.png",
  "https://cdn.midjourney.com/f5adf282-7137-4e59-9e71-0c109ac2220e/0_3.png",
  "https://cdn.midjourney.com/e3e4c940-4e57-455d-8b9d-212f41697fe8/0_0.png",
  "https://cdn.midjourney.com/e3e4c940-4e57-455d-8b9d-212f41697fe8/0_1.png",
  "https://cdn.midjourney.com/e3e4c940-4e57-455d-8b9d-212f41697fe8/0_2.png",
  "https://cdn.midjourney.com/e3e4c940-4e57-455d-8b9d-212f41697fe8/0_3.png",
  "https://cdn.midjourney.com/14363279-cbef-4f72-8691-aaebef128c07/0_0.png",
  "https://cdn.midjourney.com/14363279-cbef-4f72-8691-aaebef128c07/0_2.png",
  "https://cdn.midjourney.com/14363279-cbef-4f72-8691-aaebef128c07/0_3.png",
  "https://cdn.midjourney.com/55c329cd-0d39-4307-bb3d-38690f68942c/0_0.png",
  "https://cdn.midjourney.com/55c329cd-0d39-4307-bb3d-38690f68942c/0_1.png",
  "https://cdn.midjourney.com/55c329cd-0d39-4307-bb3d-38690f68942c/0_2.png",
  "https://cdn.midjourney.com/55c329cd-0d39-4307-bb3d-38690f68942c/0_3.png",
  "https://cdn.midjourney.com/2c9e5882-ef6d-46a2-95e7-6ee854f9d0fc/0_0.png",
  "https://cdn.midjourney.com/2c9e5882-ef6d-46a2-95e7-6ee854f9d0fc/0_1.png",
  "https://cdn.midjourney.com/2c9e5882-ef6d-46a2-95e7-6ee854f9d0fc/0_2.png",
  "https://cdn.midjourney.com/2c9e5882-ef6d-46a2-95e7-6ee854f9d0fc/0_3.png",
  "https://cdn.midjourney.com/39299be6-7172-4b87-84e9-40983d0f8a7a/0_1.png",
  "https://cdn.midjourney.com/39299be6-7172-4b87-84e9-40983d0f8a7a/0_2.png",
  "https://cdn.midjourney.com/39299be6-7172-4b87-84e9-40983d0f8a7a/0_3.png",
  "https://cdn.midjourney.com/3d797f56-268e-49ca-8879-847ffae2748e/0_0.png",
  "https://cdn.midjourney.com/3d797f56-268e-49ca-8879-847ffae2748e/0_1.png",
  "https://cdn.midjourney.com/3d797f56-268e-49ca-8879-847ffae2748e/0_2.png",
  "https://cdn.midjourney.com/3d797f56-268e-49ca-8879-847ffae2748e/0_3.png",
  "https://cdn.midjourney.com/be2232b6-81c0-442e-844c-5f455c837073/0_0.png",
  "https://cdn.midjourney.com/be2232b6-81c0-442e-844c-5f455c837073/0_1.png",
  "https://cdn.midjourney.com/be2232b6-81c0-442e-844c-5f455c837073/0_2.png",
  "https://cdn.midjourney.com/be2232b6-81c0-442e-844c-5f455c837073/0_3.png",
  "https://cdn.midjourney.com/edcace89-c30a-46f3-965a-fff83d2b56ed/0_0.png",
  "https://cdn.midjourney.com/edcace89-c30a-46f3-965a-fff83d2b56ed/0_1.png",
  "https://cdn.midjourney.com/edcace89-c30a-46f3-965a-fff83d2b56ed/0_2.png",
  "https://cdn.midjourney.com/edcace89-c30a-46f3-965a-fff83d2b56ed/0_3.png",
  "https://cdn.midjourney.com/8765523e-5ad7-4b08-b96c-f671c287ae7b/0_0.png",
  "https://cdn.midjourney.com/8765523e-5ad7-4b08-b96c-f671c287ae7b/0_2.png",
  "https://cdn.midjourney.com/8765523e-5ad7-4b08-b96c-f671c287ae7b/0_3.png",
  "https://cdn.midjourney.com/d25c58d8-161a-40ff-a15e-a630355d86af/0_0.png",
  "https://cdn.midjourney.com/d25c58d8-161a-40ff-a15e-a630355d86af/0_1.png",
  "https://cdn.midjourney.com/d25c58d8-161a-40ff-a15e-a630355d86af/0_2.png",
  "https://cdn.midjourney.com/d25c58d8-161a-40ff-a15e-a630355d86af/0_3.png",
  "https://cdn.midjourney.com/43c34c0c-72cc-40f5-a4e3-6912d025de92/0_0.png",
  "https://cdn.midjourney.com/43c34c0c-72cc-40f5-a4e3-6912d025de92/0_1.png",
  "https://cdn.midjourney.com/43c34c0c-72cc-40f5-a4e3-6912d025de92/0_2.png",
  "https://cdn.midjourney.com/f05e146b-2794-49e1-bfe8-5e1779223a05/0_0.png",
  "https://cdn.midjourney.com/f05e146b-2794-49e1-bfe8-5e1779223a05/0_1.png",
  "https://cdn.midjourney.com/f05e146b-2794-49e1-bfe8-5e1779223a05/0_2.png",
  "https://cdn.midjourney.com/f05e146b-2794-49e1-bfe8-5e1779223a05/0_3.png",
  "https://cdn.midjourney.com/cfc2b9b6-c744-4921-a74f-63f8bb7dcd97/0_0.png",
  "https://cdn.midjourney.com/cfc2b9b6-c744-4921-a74f-63f8bb7dcd97/0_1.png",
  "https://cdn.midjourney.com/cfc2b9b6-c744-4921-a74f-63f8bb7dcd97/0_2.png",
  "https://cdn.midjourney.com/cfc2b9b6-c744-4921-a74f-63f8bb7dcd97/0_3.png",
  "https://cdn.midjourney.com/f014cc12-7de7-43eb-8593-bd740be33ac0/0_0.png",
  "https://cdn.midjourney.com/f014cc12-7de7-43eb-8593-bd740be33ac0/0_1.png",
  "https://cdn.midjourney.com/f014cc12-7de7-43eb-8593-bd740be33ac0/0_2.png",
  "https://cdn.midjourney.com/f014cc12-7de7-43eb-8593-bd740be33ac0/0_3.png",
  "https://cdn.midjourney.com/3bdc0128-8db6-4d0f-ad36-2030ef861937/0_0.png",
  "https://cdn.midjourney.com/3bdc0128-8db6-4d0f-ad36-2030ef861937/0_2.png",
  "https://cdn.midjourney.com/3bdc0128-8db6-4d0f-ad36-2030ef861937/0_3.png",
  "https://cdn.midjourney.com/8d1a9c36-4e0b-44af-b121-1e1c38f32a2e/0_0.png",
  "https://cdn.midjourney.com/8d1a9c36-4e0b-44af-b121-1e1c38f32a2e/0_1.png",
  "https://cdn.midjourney.com/8d1a9c36-4e0b-44af-b121-1e1c38f32a2e/0_2.png",
  "https://cdn.midjourney.com/8d1a9c36-4e0b-44af-b121-1e1c38f32a2e/0_3.png",
  "https://cdn.midjourney.com/0123c239-244d-424f-afb1-8f937cdf865e/0_0.png",
  "https://cdn.midjourney.com/0123c239-244d-424f-afb1-8f937cdf865e/0_1.png",
  "https://cdn.midjourney.com/0123c239-244d-424f-afb1-8f937cdf865e/0_2.png",
  "https://cdn.midjourney.com/0123c239-244d-424f-afb1-8f937cdf865e/0_3.png",
  "https://cdn.midjourney.com/10faf171-71ec-4e3b-b267-ee3918d1ae0a/0_0.png",
  "https://cdn.midjourney.com/10faf171-71ec-4e3b-b267-ee3918d1ae0a/0_1.png",
  "https://cdn.midjourney.com/10faf171-71ec-4e3b-b267-ee3918d1ae0a/0_2.png",
  "https://cdn.midjourney.com/10faf171-71ec-4e3b-b267-ee3918d1ae0a/0_3.png",
  "https://cdn.midjourney.com/20d4d749-f889-4d8a-a89f-8cca101923f4/0_0.png",
  "https://cdn.midjourney.com/20d4d749-f889-4d8a-a89f-8cca101923f4/0_1.png",
  "https://cdn.midjourney.com/20d4d749-f889-4d8a-a89f-8cca101923f4/0_2.png",
  "https://cdn.midjourney.com/20d4d749-f889-4d8a-a89f-8cca101923f4/0_3.png",
  "https://cdn.midjourney.com/03225620-e6f6-4d85-8818-ffcdf1fa03b1/0_0.png",
  "https://cdn.midjourney.com/03225620-e6f6-4d85-8818-ffcdf1fa03b1/0_1.png",
  "https://cdn.midjourney.com/03225620-e6f6-4d85-8818-ffcdf1fa03b1/0_2.png",
  "https://cdn.midjourney.com/03225620-e6f6-4d85-8818-ffcdf1fa03b1/0_3.png",
  "https://cdn.midjourney.com/7f259695-d689-494e-aa5c-8bb96fe3058c/0_0.png",
  "https://cdn.midjourney.com/7f259695-d689-494e-aa5c-8bb96fe3058c/0_1.png",
  "https://cdn.midjourney.com/7f259695-d689-494e-aa5c-8bb96fe3058c/0_2.png",
  "https://cdn.midjourney.com/7f259695-d689-494e-aa5c-8bb96fe3058c/0_3.png",
  "https://cdn.midjourney.com/91622a3b-57ef-4296-9b79-0d7f1125f14f/0_0.png",
  "https://cdn.midjourney.com/91622a3b-57ef-4296-9b79-0d7f1125f14f/0_1.png",
  "https://cdn.midjourney.com/91622a3b-57ef-4296-9b79-0d7f1125f14f/0_2.png",
  "https://cdn.midjourney.com/91622a3b-57ef-4296-9b79-0d7f1125f14f/0_3.png",
  "https://cdn.midjourney.com/62c42d07-3fe9-4dc6-8dde-bb0c3ac32d1c/0_0.png",
  "https://cdn.midjourney.com/62c42d07-3fe9-4dc6-8dde-bb0c3ac32d1c/0_1.png",
  "https://cdn.midjourney.com/62c42d07-3fe9-4dc6-8dde-bb0c3ac32d1c/0_2.png",
  "https://cdn.midjourney.com/62c42d07-3fe9-4dc6-8dde-bb0c3ac32d1c/0_3.png",
  "https://cdn.midjourney.com/03aa6257-999e-427e-b0f0-fedf3a276170/0_0.png",
  "https://cdn.midjourney.com/03aa6257-999e-427e-b0f0-fedf3a276170/0_1.png",
  "https://cdn.midjourney.com/03aa6257-999e-427e-b0f0-fedf3a276170/0_2.png",
  "https://cdn.midjourney.com/03aa6257-999e-427e-b0f0-fedf3a276170/0_3.png",
  "https://cdn.midjourney.com/0d79885d-28a9-4b19-a31d-e64f705c9395/0_0.png",
  "https://cdn.midjourney.com/0d79885d-28a9-4b19-a31d-e64f705c9395/0_1.png",
  "https://cdn.midjourney.com/0d79885d-28a9-4b19-a31d-e64f705c9395/0_2.png",
  "https://cdn.midjourney.com/0d79885d-28a9-4b19-a31d-e64f705c9395/0_3.png",
  "https://cdn.midjourney.com/d03b0a9a-b587-404f-8626-ff645fc060fa/0_0.png",
  "https://cdn.midjourney.com/d03b0a9a-b587-404f-8626-ff645fc060fa/0_1.png",
  "https://cdn.midjourney.com/d03b0a9a-b587-404f-8626-ff645fc060fa/0_2.png",
  "https://cdn.midjourney.com/d03b0a9a-b587-404f-8626-ff645fc060fa/0_3.png",
  "https://cdn.midjourney.com/a5e7865a-0f83-4622-8961-9c20ea47a0e6/0_0.png",
  "https://cdn.midjourney.com/a5e7865a-0f83-4622-8961-9c20ea47a0e6/0_1.png",
  "https://cdn.midjourney.com/a5e7865a-0f83-4622-8961-9c20ea47a0e6/0_2.png",
  "https://cdn.midjourney.com/c91e3cce-4a87-49cd-bc5e-2d83d3a42353/0_0.png",
  "https://cdn.midjourney.com/c91e3cce-4a87-49cd-bc5e-2d83d3a42353/0_1.png",
  "https://cdn.midjourney.com/c91e3cce-4a87-49cd-bc5e-2d83d3a42353/0_2.png",
  "https://cdn.midjourney.com/c91e3cce-4a87-49cd-bc5e-2d83d3a42353/0_3.png",
  "https://cdn.midjourney.com/dd8f56d4-536b-4e25-a5a4-086144405518/0_0.png",
  "https://cdn.midjourney.com/dd8f56d4-536b-4e25-a5a4-086144405518/0_1.png",
  "https://cdn.midjourney.com/dd8f56d4-536b-4e25-a5a4-086144405518/0_3.png",
  "https://cdn.midjourney.com/7dacc2b8-5a20-4db1-8648-1e6285c23922/0_0.png",
  "https://cdn.midjourney.com/7dacc2b8-5a20-4db1-8648-1e6285c23922/0_1.png",
  "https://cdn.midjourney.com/7dacc2b8-5a20-4db1-8648-1e6285c23922/0_2.png",
  "https://cdn.midjourney.com/7dacc2b8-5a20-4db1-8648-1e6285c23922/0_3.png",
  "https://cdn.midjourney.com/5c4a3db2-b0ca-4d2f-9d74-b2f4d8e1a66c/0_0.png",
  "https://cdn.midjourney.com/5c4a3db2-b0ca-4d2f-9d74-b2f4d8e1a66c/0_1.png",
  "https://cdn.midjourney.com/5c4a3db2-b0ca-4d2f-9d74-b2f4d8e1a66c/0_3.png",
  "https://cdn.midjourney.com/092bf95c-5072-41c4-829b-07178273a7dc/0_0.png",
  "https://cdn.midjourney.com/092bf95c-5072-41c4-829b-07178273a7dc/0_1.png",
  "https://cdn.midjourney.com/092bf95c-5072-41c4-829b-07178273a7dc/0_2.png",
  "https://cdn.midjourney.com/092bf95c-5072-41c4-829b-07178273a7dc/0_3.png",
  "https://cdn.midjourney.com/df837e38-f514-4403-a10c-7b526df70d77/0_0.png",
  "https://cdn.midjourney.com/df837e38-f514-4403-a10c-7b526df70d77/0_1.png",
  "https://cdn.midjourney.com/df837e38-f514-4403-a10c-7b526df70d77/0_3.png",
  "https://cdn.midjourney.com/5cfbd9ef-9dea-44cc-8251-bd36fb661e9d/0_0.png",
  "https://cdn.midjourney.com/5cfbd9ef-9dea-44cc-8251-bd36fb661e9d/0_1.png",
  "https://cdn.midjourney.com/5cfbd9ef-9dea-44cc-8251-bd36fb661e9d/0_2.png",
  "https://cdn.midjourney.com/5cfbd9ef-9dea-44cc-8251-bd36fb661e9d/0_3.png",
  "https://cdn.midjourney.com/a1aa5e37-c612-4637-b051-7faaf54b79a7/0_0.png",
  "https://cdn.midjourney.com/a1aa5e37-c612-4637-b051-7faaf54b79a7/0_1.png",
  "https://cdn.midjourney.com/a1aa5e37-c612-4637-b051-7faaf54b79a7/0_2.png",
  "https://cdn.midjourney.com/bf7b2143-da09-4125-9956-63309cb22908/0_1.png",
  "https://cdn.midjourney.com/bf7b2143-da09-4125-9956-63309cb22908/0_2.png",
  "https://cdn.midjourney.com/54994efd-3890-4d98-b9c7-7ed98ae6cd52/0_1.png",
  "https://cdn.midjourney.com/54994efd-3890-4d98-b9c7-7ed98ae6cd52/0_2.png",
  "https://cdn.midjourney.com/54994efd-3890-4d98-b9c7-7ed98ae6cd52/0_3.png",
  "https://cdn.midjourney.com/116a6d51-126d-4b4e-9e45-6fda22dfb8c1/0_0.png",
  "https://cdn.midjourney.com/116a6d51-126d-4b4e-9e45-6fda22dfb8c1/0_1.png",
  "https://cdn.midjourney.com/116a6d51-126d-4b4e-9e45-6fda22dfb8c1/0_2.png",
  "https://cdn.midjourney.com/116a6d51-126d-4b4e-9e45-6fda22dfb8c1/0_3.png",
  "https://cdn.midjourney.com/f6a11458-c19b-4d36-9cc5-4931b651ad02/0_0.png",
  "https://cdn.midjourney.com/f6a11458-c19b-4d36-9cc5-4931b651ad02/0_2.png",
  "https://cdn.midjourney.com/f6a11458-c19b-4d36-9cc5-4931b651ad02/0_3.png",
  "https://cdn.midjourney.com/038db5ae-3743-43fa-b746-ea806cd958d2/0_0.png",
  "https://cdn.midjourney.com/038db5ae-3743-43fa-b746-ea806cd958d2/0_1.png",
  "https://cdn.midjourney.com/038db5ae-3743-43fa-b746-ea806cd958d2/0_2.png",
  "https://cdn.midjourney.com/038db5ae-3743-43fa-b746-ea806cd958d2/0_3.png",
  "https://cdn.midjourney.com/177e26a9-ce97-48cf-845d-d209da47293b/0_0.png",
  "https://cdn.midjourney.com/177e26a9-ce97-48cf-845d-d209da47293b/0_2.png",
  "https://cdn.midjourney.com/177e26a9-ce97-48cf-845d-d209da47293b/0_3.png",
  "https://cdn.midjourney.com/6e200e09-16eb-4eac-b059-aa41cb51bc21/0_0.png",
  "https://cdn.midjourney.com/6e200e09-16eb-4eac-b059-aa41cb51bc21/0_1.png",
  "https://cdn.midjourney.com/6e200e09-16eb-4eac-b059-aa41cb51bc21/0_2.png",
  "https://cdn.midjourney.com/6e200e09-16eb-4eac-b059-aa41cb51bc21/0_3.png",
  "https://cdn.midjourney.com/8f5028f4-21ff-4061-b27c-19625a6ab400/0_0.png",
  "https://cdn.midjourney.com/8f5028f4-21ff-4061-b27c-19625a6ab400/0_1.png",
  "https://cdn.midjourney.com/8f5028f4-21ff-4061-b27c-19625a6ab400/0_2.png",
  "https://cdn.midjourney.com/8f5028f4-21ff-4061-b27c-19625a6ab400/0_3.png",
  "https://cdn.midjourney.com/ae1832a6-39a3-406c-8fab-014283e1da37/0_0.png",
  "https://cdn.midjourney.com/ae1832a6-39a3-406c-8fab-014283e1da37/0_1.png",
  "https://cdn.midjourney.com/ae1832a6-39a3-406c-8fab-014283e1da37/0_2.png",
  "https://cdn.midjourney.com/ae1832a6-39a3-406c-8fab-014283e1da37/0_3.png",
  "https://cdn.midjourney.com/af91e8e0-b049-498f-9170-f0f3790575cc/0_0.png",
  "https://cdn.midjourney.com/af91e8e0-b049-498f-9170-f0f3790575cc/0_1.png",
  "https://cdn.midjourney.com/af91e8e0-b049-498f-9170-f0f3790575cc/0_2.png",
  "https://cdn.midjourney.com/af91e8e0-b049-498f-9170-f0f3790575cc/0_3.png",
  "https://cdn.midjourney.com/242ff386-ac03-45b4-894b-d88162b7bc16/0_0.png",
  "https://cdn.midjourney.com/242ff386-ac03-45b4-894b-d88162b7bc16/0_1.png",
  "https://cdn.midjourney.com/242ff386-ac03-45b4-894b-d88162b7bc16/0_2.png",
  "https://cdn.midjourney.com/242ff386-ac03-45b4-894b-d88162b7bc16/0_3.png",
  "https://cdn.midjourney.com/393d40e7-dfb7-43c3-8e1c-31fa5464154d/0_0.png",
  "https://cdn.midjourney.com/393d40e7-dfb7-43c3-8e1c-31fa5464154d/0_1.png",
  "https://cdn.midjourney.com/393d40e7-dfb7-43c3-8e1c-31fa5464154d/0_2.png",
  "https://cdn.midjourney.com/393d40e7-dfb7-43c3-8e1c-31fa5464154d/0_3.png",
  "https://cdn.midjourney.com/fc4bf3e4-c7d3-43e4-9570-440d756193b6/0_0.png",
  "https://cdn.midjourney.com/fc4bf3e4-c7d3-43e4-9570-440d756193b6/0_1.png",
  "https://cdn.midjourney.com/fc4bf3e4-c7d3-43e4-9570-440d756193b6/0_2.png",
  "https://cdn.midjourney.com/fc4bf3e4-c7d3-43e4-9570-440d756193b6/0_3.png",
  "https://cdn.midjourney.com/0d1ba873-6277-4c35-8fc9-0ce8945c87a1/0_0.png",
  "https://cdn.midjourney.com/0d1ba873-6277-4c35-8fc9-0ce8945c87a1/0_2.png",
  "https://cdn.midjourney.com/0d1ba873-6277-4c35-8fc9-0ce8945c87a1/0_3.png",
  "https://cdn.midjourney.com/ce758572-e9ac-441a-bbf7-831c2fe282df/0_0.png",
  "https://cdn.midjourney.com/ce758572-e9ac-441a-bbf7-831c2fe282df/0_1.png",
  "https://cdn.midjourney.com/ce758572-e9ac-441a-bbf7-831c2fe282df/0_2.png",
  "https://cdn.midjourney.com/ce758572-e9ac-441a-bbf7-831c2fe282df/0_3.png",
  "https://cdn.midjourney.com/7ecd075c-d344-43da-97bd-1efe18d46afa/0_0.png",
  "https://cdn.midjourney.com/7ecd075c-d344-43da-97bd-1efe18d46afa/0_1.png",
  "https://cdn.midjourney.com/7ecd075c-d344-43da-97bd-1efe18d46afa/0_2.png",
  "https://cdn.midjourney.com/7ecd075c-d344-43da-97bd-1efe18d46afa/0_3.png",
  "https://cdn.midjourney.com/0245967c-08e2-4bb4-bdf3-280ef1f562e4/0_0.png",
  "https://cdn.midjourney.com/0245967c-08e2-4bb4-bdf3-280ef1f562e4/0_1.png",
  "https://cdn.midjourney.com/0245967c-08e2-4bb4-bdf3-280ef1f562e4/0_2.png",
  "https://cdn.midjourney.com/0245967c-08e2-4bb4-bdf3-280ef1f562e4/0_3.png",
  "https://cdn.midjourney.com/ee624530-6f5e-4f30-b101-3b10af43aa72/0_0.png",
  "https://cdn.midjourney.com/ee624530-6f5e-4f30-b101-3b10af43aa72/0_1.png",
  "https://cdn.midjourney.com/ee624530-6f5e-4f30-b101-3b10af43aa72/0_2.png",
  "https://cdn.midjourney.com/ee624530-6f5e-4f30-b101-3b10af43aa72/0_3.png",
  "https://cdn.midjourney.com/eb6a8896-de9f-4ded-b396-abb195329d0f/0_0.png",
  "https://cdn.midjourney.com/eb6a8896-de9f-4ded-b396-abb195329d0f/0_1.png",
  "https://cdn.midjourney.com/eb6a8896-de9f-4ded-b396-abb195329d0f/0_2.png",
  "https://cdn.midjourney.com/eb6a8896-de9f-4ded-b396-abb195329d0f/0_3.png",
  "https://cdn.midjourney.com/f39dfbd9-eb01-419a-bdb3-7591ce317df2/0_0.png",
  "https://cdn.midjourney.com/f39dfbd9-eb01-419a-bdb3-7591ce317df2/0_1.png",
  "https://cdn.midjourney.com/f39dfbd9-eb01-419a-bdb3-7591ce317df2/0_2.png",
  "https://cdn.midjourney.com/f39dfbd9-eb01-419a-bdb3-7591ce317df2/0_3.png",
  "https://cdn.midjourney.com/d734f728-ab57-42bd-b27b-7a8a23e85959/0_0.png",
  "https://cdn.midjourney.com/d734f728-ab57-42bd-b27b-7a8a23e85959/0_1.png",
  "https://cdn.midjourney.com/d734f728-ab57-42bd-b27b-7a8a23e85959/0_2.png",
  "https://cdn.midjourney.com/d734f728-ab57-42bd-b27b-7a8a23e85959/0_3.png",
  "https://cdn.midjourney.com/3d0eb377-2e4a-4f6a-b650-bf5657b84249/0_0.png",
  "https://cdn.midjourney.com/3d0eb377-2e4a-4f6a-b650-bf5657b84249/0_1.png",
  "https://cdn.midjourney.com/3d0eb377-2e4a-4f6a-b650-bf5657b84249/0_2.png",
  "https://cdn.midjourney.com/3d0eb377-2e4a-4f6a-b650-bf5657b84249/0_3.png",
  "https://cdn.midjourney.com/d6377b97-bbf6-4a45-b1a6-2f8629a962d7/0_0.png",
  "https://cdn.midjourney.com/d6377b97-bbf6-4a45-b1a6-2f8629a962d7/0_1.png",
  "https://cdn.midjourney.com/d6377b97-bbf6-4a45-b1a6-2f8629a962d7/0_3.png",
  "https://cdn.midjourney.com/1c74c64d-b39e-4daa-b8c1-0fa17aebb6ae/0_0.png",
  "https://cdn.midjourney.com/1c74c64d-b39e-4daa-b8c1-0fa17aebb6ae/0_1.png",
  "https://cdn.midjourney.com/1c74c64d-b39e-4daa-b8c1-0fa17aebb6ae/0_2.png",
  "https://cdn.midjourney.com/1c74c64d-b39e-4daa-b8c1-0fa17aebb6ae/0_3.png",
  "https://cdn.midjourney.com/3a72c172-cfff-47e1-a1ae-3bd3a0c06bcc/0_0.png",
  "https://cdn.midjourney.com/3a72c172-cfff-47e1-a1ae-3bd3a0c06bcc/0_1.png",
  "https://cdn.midjourney.com/3a72c172-cfff-47e1-a1ae-3bd3a0c06bcc/0_2.png",
  "https://cdn.midjourney.com/3a72c172-cfff-47e1-a1ae-3bd3a0c06bcc/0_3.png",
  "https://cdn.midjourney.com/683b2c0a-c841-4786-a844-25543d0eec39/0_0.png",
  "https://cdn.midjourney.com/683b2c0a-c841-4786-a844-25543d0eec39/0_1.png",
  "https://cdn.midjourney.com/683b2c0a-c841-4786-a844-25543d0eec39/0_2.png",
  "https://cdn.midjourney.com/683b2c0a-c841-4786-a844-25543d0eec39/0_3.png",
  "https://cdn.midjourney.com/c12613aa-c5cc-4cef-a70d-33898039220d/0_0.png",
  "https://cdn.midjourney.com/c12613aa-c5cc-4cef-a70d-33898039220d/0_1.png",
  "https://cdn.midjourney.com/c12613aa-c5cc-4cef-a70d-33898039220d/0_2.png",
  "https://cdn.midjourney.com/c12613aa-c5cc-4cef-a70d-33898039220d/0_3.png",
  "https://cdn.midjourney.com/605dc0a2-fe95-4345-b549-3ff50f2998c5/0_0.png",
  "https://cdn.midjourney.com/605dc0a2-fe95-4345-b549-3ff50f2998c5/0_1.png",
  "https://cdn.midjourney.com/605dc0a2-fe95-4345-b549-3ff50f2998c5/0_2.png",
  "https://cdn.midjourney.com/605dc0a2-fe95-4345-b549-3ff50f2998c5/0_3.png",
  "https://cdn.midjourney.com/ac5d4516-15a1-4dab-a225-c78a0d26a9f7/0_0.png",
  "https://cdn.midjourney.com/ac5d4516-15a1-4dab-a225-c78a0d26a9f7/0_1.png",
  "https://cdn.midjourney.com/ac5d4516-15a1-4dab-a225-c78a0d26a9f7/0_2.png",
  "https://cdn.midjourney.com/6c71e317-be07-442a-b026-2d8baa1e2dbc/0_0.png",
  "https://cdn.midjourney.com/6c71e317-be07-442a-b026-2d8baa1e2dbc/0_2.png",
  "https://cdn.midjourney.com/6c71e317-be07-442a-b026-2d8baa1e2dbc/0_3.png",
  "https://cdn.midjourney.com/fd7f51b0-55f7-44e8-8b2a-7656368b09ff/0_0.png",
  "https://cdn.midjourney.com/fd7f51b0-55f7-44e8-8b2a-7656368b09ff/0_1.png",
  "https://cdn.midjourney.com/fd7f51b0-55f7-44e8-8b2a-7656368b09ff/0_2.png",
  "https://cdn.midjourney.com/febf8402-695a-4c21-a3ca-c8746b8b9965/0_0.png",
  "https://cdn.midjourney.com/febf8402-695a-4c21-a3ca-c8746b8b9965/0_1.png",
  "https://cdn.midjourney.com/febf8402-695a-4c21-a3ca-c8746b8b9965/0_2.png",
  "https://cdn.midjourney.com/febf8402-695a-4c21-a3ca-c8746b8b9965/0_3.png",
  "https://cdn.midjourney.com/4c574edb-81d3-4ca5-8e33-a9355cb7615e/0_1.png",
  "https://cdn.midjourney.com/4c574edb-81d3-4ca5-8e33-a9355cb7615e/0_2.png",
  "https://cdn.midjourney.com/4c574edb-81d3-4ca5-8e33-a9355cb7615e/0_3.png",
  "https://cdn.midjourney.com/ed5906fd-483d-4ac1-9ecc-e04598c2c172/0_1.png",
  "https://cdn.midjourney.com/ed5906fd-483d-4ac1-9ecc-e04598c2c172/0_2.png",
  "https://cdn.midjourney.com/ed5906fd-483d-4ac1-9ecc-e04598c2c172/0_3.png",
  "https://cdn.midjourney.com/a3b1320d-c84a-4ca3-a751-b1fc095ae025/0_0.png",
  "https://cdn.midjourney.com/a3b1320d-c84a-4ca3-a751-b1fc095ae025/0_1.png",
  "https://cdn.midjourney.com/a3b1320d-c84a-4ca3-a751-b1fc095ae025/0_2.png",
  "https://cdn.midjourney.com/a3b1320d-c84a-4ca3-a751-b1fc095ae025/0_3.png",
  "https://cdn.midjourney.com/5cc06296-834a-4183-a9d4-4b0ec051e8d3/0_0.png",
  "https://cdn.midjourney.com/5cc06296-834a-4183-a9d4-4b0ec051e8d3/0_2.png",
  "https://cdn.midjourney.com/5cc06296-834a-4183-a9d4-4b0ec051e8d3/0_3.png",
  "https://cdn.midjourney.com/49aa55eb-2ab6-472c-8b93-2254cb126d3f/0_0.png",
  "https://cdn.midjourney.com/49aa55eb-2ab6-472c-8b93-2254cb126d3f/0_1.png",
  "https://cdn.midjourney.com/49aa55eb-2ab6-472c-8b93-2254cb126d3f/0_2.png",
  "https://cdn.midjourney.com/330c1658-216d-4431-95c8-f58b431c31cd/0_0.png",
  "https://cdn.midjourney.com/330c1658-216d-4431-95c8-f58b431c31cd/0_1.png",
  "https://cdn.midjourney.com/330c1658-216d-4431-95c8-f58b431c31cd/0_2.png",
  "https://cdn.midjourney.com/330c1658-216d-4431-95c8-f58b431c31cd/0_3.png",
  "https://cdn.midjourney.com/74ecf9e7-b1be-4d08-89e9-89d3206f9241/0_0.png",
  "https://cdn.midjourney.com/74ecf9e7-b1be-4d08-89e9-89d3206f9241/0_1.png",
  "https://cdn.midjourney.com/74ecf9e7-b1be-4d08-89e9-89d3206f9241/0_2.png",
  "https://cdn.midjourney.com/3214564c-f3bf-42e0-9b37-32c224d8e802/0_0.png",
  "https://cdn.midjourney.com/3214564c-f3bf-42e0-9b37-32c224d8e802/0_2.png",
  "https://cdn.midjourney.com/3214564c-f3bf-42e0-9b37-32c224d8e802/0_3.png",
  "https://cdn.midjourney.com/b55dc69f-b90b-4ff4-82d9-81640b689e57/0_0.png",
  "https://cdn.midjourney.com/fe84b96e-8bb0-4e67-85a2-42dee5928bfc/0_0.png",
  "https://cdn.midjourney.com/fe84b96e-8bb0-4e67-85a2-42dee5928bfc/0_1.png",
  "https://cdn.midjourney.com/fe84b96e-8bb0-4e67-85a2-42dee5928bfc/0_2.png",
  "https://cdn.midjourney.com/fe84b96e-8bb0-4e67-85a2-42dee5928bfc/0_3.png",
  "https://cdn.midjourney.com/a13d6659-79fb-49d2-ac8b-44c9f04d7691/0_0.png",
  "https://cdn.midjourney.com/a13d6659-79fb-49d2-ac8b-44c9f04d7691/0_2.png",
  "https://cdn.midjourney.com/a13d6659-79fb-49d2-ac8b-44c9f04d7691/0_3.png",
  "https://cdn.midjourney.com/7e928a94-6bd0-44b6-a519-1dc811bc8547/0_0.png",
  "https://cdn.midjourney.com/7e928a94-6bd0-44b6-a519-1dc811bc8547/0_1.png",
  "https://cdn.midjourney.com/7e928a94-6bd0-44b6-a519-1dc811bc8547/0_2.png",
  "https://cdn.midjourney.com/7e928a94-6bd0-44b6-a519-1dc811bc8547/0_3.png",
  "https://cdn.midjourney.com/945f9ed5-d8ab-41a5-a7b7-d28dba16160d/0_0.png",
  "https://cdn.midjourney.com/945f9ed5-d8ab-41a5-a7b7-d28dba16160d/0_1.png",
  "https://cdn.midjourney.com/945f9ed5-d8ab-41a5-a7b7-d28dba16160d/0_2.png",
  "https://cdn.midjourney.com/945f9ed5-d8ab-41a5-a7b7-d28dba16160d/0_3.png",
  "https://cdn.midjourney.com/f4aec712-1951-42c5-b278-bfc90ee1d82b/0_0.png",
  "https://cdn.midjourney.com/f4aec712-1951-42c5-b278-bfc90ee1d82b/0_1.png",
  "https://cdn.midjourney.com/f4aec712-1951-42c5-b278-bfc90ee1d82b/0_2.png",
  "https://cdn.midjourney.com/f4aec712-1951-42c5-b278-bfc90ee1d82b/0_3.png",
  "https://cdn.midjourney.com/70b87881-9479-480d-8d87-a0e221d6154b/0_0.png",
  "https://cdn.midjourney.com/70b87881-9479-480d-8d87-a0e221d6154b/0_1.png",
  "https://cdn.midjourney.com/cd126050-3fe0-4461-98a2-6fc812fb9b4b/0_0.png",
  "https://cdn.midjourney.com/cd126050-3fe0-4461-98a2-6fc812fb9b4b/0_1.png",
  "https://cdn.midjourney.com/cd126050-3fe0-4461-98a2-6fc812fb9b4b/0_2.png",
  "https://cdn.midjourney.com/dd751af4-a359-4bec-9497-3d8814137298/0_0.png",
  "https://cdn.midjourney.com/dd751af4-a359-4bec-9497-3d8814137298/0_1.png",
  "https://cdn.midjourney.com/dd751af4-a359-4bec-9497-3d8814137298/0_2.png",
  "https://cdn.midjourney.com/dd751af4-a359-4bec-9497-3d8814137298/0_3.png",
  "https://cdn.midjourney.com/5546e8ce-464b-43d2-82d0-2f857994504a/0_0.png",
  "https://cdn.midjourney.com/5546e8ce-464b-43d2-82d0-2f857994504a/0_1.png",
  "https://cdn.midjourney.com/5546e8ce-464b-43d2-82d0-2f857994504a/0_2.png",
  "https://cdn.midjourney.com/a3c7c59e-b5a3-4b4b-a641-5d0e2a380df5/0_0.png",
  "https://cdn.midjourney.com/a3c7c59e-b5a3-4b4b-a641-5d0e2a380df5/0_1.png",
  "https://cdn.midjourney.com/322a794f-2222-4ddd-837f-e71d6ac1a1da/0_0.png",
  "https://cdn.midjourney.com/322a794f-2222-4ddd-837f-e71d6ac1a1da/0_1.png",
  "https://cdn.midjourney.com/322a794f-2222-4ddd-837f-e71d6ac1a1da/0_2.png",
  "https://cdn.midjourney.com/322a794f-2222-4ddd-837f-e71d6ac1a1da/0_3.png",
  "https://cdn.midjourney.com/b0480f93-038d-4943-92cf-dc0fba3eb901/0_0.png",
  "https://cdn.midjourney.com/b0480f93-038d-4943-92cf-dc0fba3eb901/0_1.png",
  "https://cdn.midjourney.com/b0480f93-038d-4943-92cf-dc0fba3eb901/0_2.png",
  "https://cdn.midjourney.com/7263a2cd-ea17-4c40-a79b-848c07e95ec6/0_0.png",
  "https://cdn.midjourney.com/7263a2cd-ea17-4c40-a79b-848c07e95ec6/0_1.png",
  "https://cdn.midjourney.com/7263a2cd-ea17-4c40-a79b-848c07e95ec6/0_2.png",
  "https://cdn.midjourney.com/7263a2cd-ea17-4c40-a79b-848c07e95ec6/0_3.png",
  "https://cdn.midjourney.com/56d4bf96-78ff-4811-b105-54c77c87b572/0_0.png",
  "https://cdn.midjourney.com/56d4bf96-78ff-4811-b105-54c77c87b572/0_1.png",
  "https://cdn.midjourney.com/56d4bf96-78ff-4811-b105-54c77c87b572/0_2.png",
  "https://cdn.midjourney.com/56d4bf96-78ff-4811-b105-54c77c87b572/0_3.png",
  "https://cdn.midjourney.com/d9316d2c-2610-4219-9a56-97c0e9d39619/0_0.png",
  "https://cdn.midjourney.com/d9316d2c-2610-4219-9a56-97c0e9d39619/0_2.png",
  "https://cdn.midjourney.com/d9316d2c-2610-4219-9a56-97c0e9d39619/0_3.png",
  "https://cdn.midjourney.com/0ddd81c3-dc92-4c5c-a875-e8c9c202b6fe/0_0.png",
  "https://cdn.midjourney.com/0ddd81c3-dc92-4c5c-a875-e8c9c202b6fe/0_1.png",
  "https://cdn.midjourney.com/0ddd81c3-dc92-4c5c-a875-e8c9c202b6fe/0_2.png",
  "https://cdn.midjourney.com/0ddd81c3-dc92-4c5c-a875-e8c9c202b6fe/0_3.png",
  "https://cdn.midjourney.com/03159974-4a14-42da-b5df-0c1b0fe974f8/0_1.png",
  "https://cdn.midjourney.com/03159974-4a14-42da-b5df-0c1b0fe974f8/0_2.png",
  "https://cdn.midjourney.com/03159974-4a14-42da-b5df-0c1b0fe974f8/0_3.png",
  "https://cdn.midjourney.com/8093d1ac-c904-4c41-9f51-725616e7b71f/0_0.png",
  "https://cdn.midjourney.com/8093d1ac-c904-4c41-9f51-725616e7b71f/0_1.png",
  "https://cdn.midjourney.com/8093d1ac-c904-4c41-9f51-725616e7b71f/0_2.png",
  "https://cdn.midjourney.com/8093d1ac-c904-4c41-9f51-725616e7b71f/0_3.png",
  "https://cdn.midjourney.com/91785c9b-d1d3-4b25-bf4f-4fae152c25ff/0_0.png",
  "https://cdn.midjourney.com/91785c9b-d1d3-4b25-bf4f-4fae152c25ff/0_1.png",
  "https://cdn.midjourney.com/fd17e17d-4ed0-41a0-bed3-dd2d8ad1cfc0/0_0.png",
  "https://cdn.midjourney.com/fd17e17d-4ed0-41a0-bed3-dd2d8ad1cfc0/0_1.png",
  "https://cdn.midjourney.com/fd17e17d-4ed0-41a0-bed3-dd2d8ad1cfc0/0_2.png",
  "https://cdn.midjourney.com/fd17e17d-4ed0-41a0-bed3-dd2d8ad1cfc0/0_3.png",
  "https://cdn.midjourney.com/df9e1e2f-2569-49d2-ac6a-967f615c2df8/0_0.png",
  "https://cdn.midjourney.com/df9e1e2f-2569-49d2-ac6a-967f615c2df8/0_1.png",
  "https://cdn.midjourney.com/df9e1e2f-2569-49d2-ac6a-967f615c2df8/0_2.png",
  "https://cdn.midjourney.com/df9e1e2f-2569-49d2-ac6a-967f615c2df8/0_3.png",
  "https://cdn.midjourney.com/4c0bb64a-2fe6-4768-8542-d55c0b0be627/0_0.png",
  "https://cdn.midjourney.com/4c0bb64a-2fe6-4768-8542-d55c0b0be627/0_1.png",
  "https://cdn.midjourney.com/4c0bb64a-2fe6-4768-8542-d55c0b0be627/0_2.png",
  "https://cdn.midjourney.com/4c0bb64a-2fe6-4768-8542-d55c0b0be627/0_3.png",
  "https://cdn.midjourney.com/3074ab60-7ae8-48da-9f7f-469f4c3202ca/0_0.png",
  "https://cdn.midjourney.com/3074ab60-7ae8-48da-9f7f-469f4c3202ca/0_1.png",
  "https://cdn.midjourney.com/3074ab60-7ae8-48da-9f7f-469f4c3202ca/0_3.png",
  "https://cdn.midjourney.com/04081ec0-de51-49a4-9066-d7d6b220db3f/0_0.png",
  "https://cdn.midjourney.com/04081ec0-de51-49a4-9066-d7d6b220db3f/0_1.png",
  "https://cdn.midjourney.com/04081ec0-de51-49a4-9066-d7d6b220db3f/0_2.png",
  "https://cdn.midjourney.com/9ff234ec-7ac8-4ecb-82f4-c1c57c1c9ba5/0_0.png",
  "https://cdn.midjourney.com/9ff234ec-7ac8-4ecb-82f4-c1c57c1c9ba5/0_1.png",
  "https://cdn.midjourney.com/9ff234ec-7ac8-4ecb-82f4-c1c57c1c9ba5/0_3.png",
  "https://cdn.midjourney.com/377f0181-c498-47e3-a713-9fca39a009bb/0_0.png",
  "https://cdn.midjourney.com/377f0181-c498-47e3-a713-9fca39a009bb/0_1.png",
  "https://cdn.midjourney.com/377f0181-c498-47e3-a713-9fca39a009bb/0_3.png",
  "https://cdn.midjourney.com/eee52078-4805-4d87-8644-dfd7c0b82d22/0_0.png",
  "https://cdn.midjourney.com/eee52078-4805-4d87-8644-dfd7c0b82d22/0_1.png",
  "https://cdn.midjourney.com/eee52078-4805-4d87-8644-dfd7c0b82d22/0_2.png",
  "https://cdn.midjourney.com/eee52078-4805-4d87-8644-dfd7c0b82d22/0_3.png",
  "https://cdn.midjourney.com/7e8671c1-c5b8-4e7b-bc9f-8f3cedd2b81e/0_0.png",
  "https://cdn.midjourney.com/7e8671c1-c5b8-4e7b-bc9f-8f3cedd2b81e/0_3.png",
  "https://cdn.midjourney.com/028bdb2f-b09b-4452-b9fb-2d68661401f9/0_1.png",
  "https://cdn.midjourney.com/028bdb2f-b09b-4452-b9fb-2d68661401f9/0_2.png",
  "https://cdn.midjourney.com/807af462-9b49-4dd6-9114-90c885beca7c/0_0.png",
  "https://cdn.midjourney.com/807af462-9b49-4dd6-9114-90c885beca7c/0_2.png",
  "https://cdn.midjourney.com/807af462-9b49-4dd6-9114-90c885beca7c/0_3.png",
  "https://cdn.midjourney.com/c5351251-9b42-460f-bf7a-56d449ed0eaf/0_0.png",
  "https://cdn.midjourney.com/c5351251-9b42-460f-bf7a-56d449ed0eaf/0_2.png",
  "https://cdn.midjourney.com/c5351251-9b42-460f-bf7a-56d449ed0eaf/0_3.png",
  "https://cdn.midjourney.com/833d8e9a-5843-4c9f-884c-c7a323515d56/0_0.png",
  "https://cdn.midjourney.com/833d8e9a-5843-4c9f-884c-c7a323515d56/0_1.png",
  "https://cdn.midjourney.com/833d8e9a-5843-4c9f-884c-c7a323515d56/0_2.png",
  "https://cdn.midjourney.com/833d8e9a-5843-4c9f-884c-c7a323515d56/0_3.png",
  "https://cdn.midjourney.com/f716e187-0d0a-4a2e-86d8-536065d739f2/0_0.png",
  "https://cdn.midjourney.com/f716e187-0d0a-4a2e-86d8-536065d739f2/0_1.png",
  "https://cdn.midjourney.com/f716e187-0d0a-4a2e-86d8-536065d739f2/0_3.png",
  "https://cdn.midjourney.com/f43fe6ab-23e2-4da1-b38b-a7bedb35c05a/0_0.png",
  "https://cdn.midjourney.com/f43fe6ab-23e2-4da1-b38b-a7bedb35c05a/0_1.png",
  "https://cdn.midjourney.com/f43fe6ab-23e2-4da1-b38b-a7bedb35c05a/0_2.png",
  "https://cdn.midjourney.com/f43fe6ab-23e2-4da1-b38b-a7bedb35c05a/0_3.png",
  "https://cdn.midjourney.com/a8f2c3de-78e4-49c3-811d-cd45cd396d7c/0_0.png",
  "https://cdn.midjourney.com/a8f2c3de-78e4-49c3-811d-cd45cd396d7c/0_1.png",
  "https://cdn.midjourney.com/15bf82ae-4567-420f-a319-10e2e1434fb7/0_0.png",
  "https://cdn.midjourney.com/15bf82ae-4567-420f-a319-10e2e1434fb7/0_2.png",
  "https://cdn.midjourney.com/15bf82ae-4567-420f-a319-10e2e1434fb7/0_3.png",
  "https://cdn.midjourney.com/f807ce79-5da7-4380-9bbe-d8bfe20e3f3e/0_2.png",
  "https://cdn.midjourney.com/f807ce79-5da7-4380-9bbe-d8bfe20e3f3e/0_3.png",
  "https://cdn.midjourney.com/0c845ecc-d345-4de0-8e39-b83dee579ea6/0_1.png",
  "https://cdn.midjourney.com/a163a920-c1b4-4054-9b21-4161acab5e67/0_0.png",
  "https://cdn.midjourney.com/a163a920-c1b4-4054-9b21-4161acab5e67/0_2.png",
  "https://cdn.midjourney.com/2c2e27f6-dc37-4182-a5ef-64f788ae3773/0_0.png",
  "https://cdn.midjourney.com/2c2e27f6-dc37-4182-a5ef-64f788ae3773/0_1.png",
  "https://cdn.midjourney.com/2c2e27f6-dc37-4182-a5ef-64f788ae3773/0_2.png",
  "https://cdn.midjourney.com/2c2e27f6-dc37-4182-a5ef-64f788ae3773/0_3.png",
  "https://cdn.midjourney.com/26a1a7eb-ca1e-4d50-9f0b-030ab07ef23e/0_0.png",
  "https://cdn.midjourney.com/26a1a7eb-ca1e-4d50-9f0b-030ab07ef23e/0_2.png",
  "https://cdn.midjourney.com/26a1a7eb-ca1e-4d50-9f0b-030ab07ef23e/0_3.png",
  "https://cdn.midjourney.com/f8a55c65-043c-409b-9386-2ea2d2f78b29/0_0.png",
  "https://cdn.midjourney.com/f8a55c65-043c-409b-9386-2ea2d2f78b29/0_1.png",
  "https://cdn.midjourney.com/f8a55c65-043c-409b-9386-2ea2d2f78b29/0_3.png",
  "https://cdn.midjourney.com/f6949501-af12-404f-a576-ed9c233553cb/0_0.png",
  "https://cdn.midjourney.com/f6949501-af12-404f-a576-ed9c233553cb/0_1.png",
  "https://cdn.midjourney.com/f6949501-af12-404f-a576-ed9c233553cb/0_2.png",
  "https://cdn.midjourney.com/9942dfe1-1791-44ac-8370-35217276b495/0_0.png",
  "https://cdn.midjourney.com/9942dfe1-1791-44ac-8370-35217276b495/0_2.png",
  "https://cdn.midjourney.com/f419095e-f562-49bc-9133-d392d12acd75/0_0.png",
  "https://cdn.midjourney.com/f419095e-f562-49bc-9133-d392d12acd75/0_2.png",
  "https://cdn.midjourney.com/f419095e-f562-49bc-9133-d392d12acd75/0_3.png",
  "https://cdn.midjourney.com/d234d729-809e-460e-a391-09f381cfd274/0_0.png",
  "https://cdn.midjourney.com/d234d729-809e-460e-a391-09f381cfd274/0_2.png",
  "https://cdn.midjourney.com/3106e2bf-0eb4-4609-a482-91233e521a88/0_0.png",
  "https://cdn.midjourney.com/3106e2bf-0eb4-4609-a482-91233e521a88/0_1.png",
  "https://cdn.midjourney.com/3106e2bf-0eb4-4609-a482-91233e521a88/0_3.png",
  "https://cdn.midjourney.com/63bf999d-5548-4800-baf0-b2852a495b7a/0_0.png",
  "https://cdn.midjourney.com/63bf999d-5548-4800-baf0-b2852a495b7a/0_1.png",
  "https://cdn.midjourney.com/63bf999d-5548-4800-baf0-b2852a495b7a/0_2.png",
  "https://cdn.midjourney.com/63bf999d-5548-4800-baf0-b2852a495b7a/0_3.png",
  "https://cdn.midjourney.com/9993861d-1027-40d8-a3d7-032bded818b2/0_1.png",
  "https://cdn.midjourney.com/9993861d-1027-40d8-a3d7-032bded818b2/0_2.png",
  "https://cdn.midjourney.com/9993861d-1027-40d8-a3d7-032bded818b2/0_3.png",
  "https://cdn.midjourney.com/cf5c407f-b555-4a07-b7b5-c67c3424a883/0_0.png",
  "https://cdn.midjourney.com/cf5c407f-b555-4a07-b7b5-c67c3424a883/0_1.png",
  "https://cdn.midjourney.com/cf5c407f-b555-4a07-b7b5-c67c3424a883/0_2.png",
  "https://cdn.midjourney.com/cf5c407f-b555-4a07-b7b5-c67c3424a883/0_3.png",
  "https://cdn.midjourney.com/1f0f2fca-cc96-48a3-99aa-44d6b833f2c0/0_0.png",
  "https://cdn.midjourney.com/1f0f2fca-cc96-48a3-99aa-44d6b833f2c0/0_1.png",
  "https://cdn.midjourney.com/1f0f2fca-cc96-48a3-99aa-44d6b833f2c0/0_3.png",
  "https://cdn.midjourney.com/46d5492a-bb44-4bf0-ac47-21fdeb7b1f09/0_0.png",
  "https://cdn.midjourney.com/46d5492a-bb44-4bf0-ac47-21fdeb7b1f09/0_2.png",
  "https://cdn.midjourney.com/46d5492a-bb44-4bf0-ac47-21fdeb7b1f09/0_3.png",
  "https://cdn.midjourney.com/15c8283f-d1e8-42de-be0d-950fdf49c681/0_0.png",
  "https://cdn.midjourney.com/15c8283f-d1e8-42de-be0d-950fdf49c681/0_1.png",
  "https://cdn.midjourney.com/15c8283f-d1e8-42de-be0d-950fdf49c681/0_3.png",
  "https://cdn.midjourney.com/11c5a8a5-f432-4ee5-b307-5e87ab59206c/0_0.png",
  "https://cdn.midjourney.com/11c5a8a5-f432-4ee5-b307-5e87ab59206c/0_1.png",
  "https://cdn.midjourney.com/11c5a8a5-f432-4ee5-b307-5e87ab59206c/0_2.png",
  "https://cdn.midjourney.com/11c5a8a5-f432-4ee5-b307-5e87ab59206c/0_3.png",
  "https://cdn.midjourney.com/cf88846f-35d8-4691-a108-5327c05e5789/0_0.png",
  "https://cdn.midjourney.com/cf88846f-35d8-4691-a108-5327c05e5789/0_1.png",
  "https://cdn.midjourney.com/cf88846f-35d8-4691-a108-5327c05e5789/0_3.png",
  "https://cdn.midjourney.com/e39f3cb1-fc65-4ad5-a366-9ee77ff24c99/0_0.png",
  "https://cdn.midjourney.com/e39f3cb1-fc65-4ad5-a366-9ee77ff24c99/0_1.png",
  "https://cdn.midjourney.com/e39f3cb1-fc65-4ad5-a366-9ee77ff24c99/0_2.png",
  "https://cdn.midjourney.com/e39f3cb1-fc65-4ad5-a366-9ee77ff24c99/0_3.png",
  "https://cdn.midjourney.com/7d431779-6ab6-4410-b495-151fac682b8d/0_0.png",
  "https://cdn.midjourney.com/7d431779-6ab6-4410-b495-151fac682b8d/0_1.png",
  "https://cdn.midjourney.com/7d431779-6ab6-4410-b495-151fac682b8d/0_2.png",
  "https://cdn.midjourney.com/7d431779-6ab6-4410-b495-151fac682b8d/0_3.png",
  "https://cdn.midjourney.com/ded2b3eb-4041-4875-b84e-77c5ce573be3/0_0.png",
  "https://cdn.midjourney.com/ded2b3eb-4041-4875-b84e-77c5ce573be3/0_1.png",
  "https://cdn.midjourney.com/ded2b3eb-4041-4875-b84e-77c5ce573be3/0_3.png",
  "https://cdn.midjourney.com/e5e781ce-0690-49ab-a03d-cd89aa4c90de/0_0.png",
  "https://cdn.midjourney.com/e5e781ce-0690-49ab-a03d-cd89aa4c90de/0_1.png",
  "https://cdn.midjourney.com/e5e781ce-0690-49ab-a03d-cd89aa4c90de/0_2.png",
  "https://cdn.midjourney.com/ec317c3d-9ee1-41f2-b84b-c7d774513a3e/0_0.png",
  "https://cdn.midjourney.com/ec317c3d-9ee1-41f2-b84b-c7d774513a3e/0_1.png",
  "https://cdn.midjourney.com/ec317c3d-9ee1-41f2-b84b-c7d774513a3e/0_2.png",
  "https://cdn.midjourney.com/ec317c3d-9ee1-41f2-b84b-c7d774513a3e/0_3.png",
  "https://cdn.midjourney.com/bc1341c3-d330-4d2f-a6ce-a2d887acdbb8/0_0.png",
  "https://cdn.midjourney.com/bc1341c3-d330-4d2f-a6ce-a2d887acdbb8/0_1.png",
  "https://cdn.midjourney.com/bc1341c3-d330-4d2f-a6ce-a2d887acdbb8/0_3.png",
  "https://cdn.midjourney.com/a3305cae-c71b-4adc-94d7-b7d0ee8ee9a6/0_1.png",
  "https://cdn.midjourney.com/a3305cae-c71b-4adc-94d7-b7d0ee8ee9a6/0_3.png",
  "https://cdn.midjourney.com/1908cc44-646d-4ff5-b98c-93a580e7b104/0_0.png",
  "https://cdn.midjourney.com/1908cc44-646d-4ff5-b98c-93a580e7b104/0_2.png",
  "https://cdn.midjourney.com/1908cc44-646d-4ff5-b98c-93a580e7b104/0_3.png",
  "https://cdn.midjourney.com/27ec56f4-12b0-4968-a8fa-8840bc6d7104/0_0.png",
  "https://cdn.midjourney.com/27ec56f4-12b0-4968-a8fa-8840bc6d7104/0_2.png",
  "https://cdn.midjourney.com/27ec56f4-12b0-4968-a8fa-8840bc6d7104/0_3.png",
  "https://cdn.midjourney.com/5030cc10-c897-40fe-9fd4-52c616fe307b/0_0.png",
  "https://cdn.midjourney.com/5030cc10-c897-40fe-9fd4-52c616fe307b/0_1.png",
  "https://cdn.midjourney.com/5030cc10-c897-40fe-9fd4-52c616fe307b/0_2.png",
  "https://cdn.midjourney.com/5030cc10-c897-40fe-9fd4-52c616fe307b/0_3.png",
  "https://cdn.midjourney.com/b5b437ad-ed83-4007-b21d-b5593c563236/0_1.png",
  "https://cdn.midjourney.com/b5b437ad-ed83-4007-b21d-b5593c563236/0_2.png",
  "https://cdn.midjourney.com/32be85a1-1b3f-434f-a3b9-eba3e04a8ad2/0_0.png",
  "https://cdn.midjourney.com/32be85a1-1b3f-434f-a3b9-eba3e04a8ad2/0_1.png",
  "https://cdn.midjourney.com/32be85a1-1b3f-434f-a3b9-eba3e04a8ad2/0_2.png",
  "https://cdn.midjourney.com/32be85a1-1b3f-434f-a3b9-eba3e04a8ad2/0_3.png",
  "https://cdn.midjourney.com/5a6dc608-e102-485d-aa66-3af3786f9b55/0_0.png",
  "https://cdn.midjourney.com/5a6dc608-e102-485d-aa66-3af3786f9b55/0_1.png",
  "https://cdn.midjourney.com/5a6dc608-e102-485d-aa66-3af3786f9b55/0_2.png",
  "https://cdn.midjourney.com/5a6dc608-e102-485d-aa66-3af3786f9b55/0_3.png"
];

let sigils = [];
let song;
let fft;
let amp;

// Grid system
let gridCells = [];
let availableIndices = [];
let cellSize = 80;
let cols, rows;

// Audio reactive parameters
let bassEnergy = 0;
let midEnergy = 0;
let highEnergy = 0;
let overallVolume = 0;

// Progressive intensity (evolves over song duration)
let songProgress = 0;
let intensity = 0;

// Loading and playback state
let imagesLoaded = 0;
let totalImages = 0;
let allLoaded = false;
let isPlaying = false;
let playButton;

// Effect types
const EFFECTS = {
  NONE: 0,
  DISPLACEMENT: 1,
  SCANLINES: 2,
  PIXELATE: 3,
  ROTATE_JITTER: 4,
  SCALE_PULSE: 5,
  RGB_SPLIT: 6,
  MIRROR: 7,
  EDGE_DISTORT: 8
};

function preload() {
  // Load audio file
  song = loadSound('TECHNOMAGI vs EGREGORES Year 3000 (FULL AUDIO).m4a');

  totalImages = sigilURLs.length;

  // Load all sigil images with CORS support
  for (let url of sigilURLs) {
    loadImage(url,
      (img) => {
        sigils.push(img);
        imagesLoaded++;
        if (imagesLoaded === totalImages) {
          allLoaded = true;
        }
      },
      () => {
        // On error, load a blank placeholder
        console.log('Failed to load:', url);
        let placeholder = createGraphics(100, 100);
        placeholder.background(50);
        sigils.push(placeholder);
        imagesLoaded++;
        if (imagesLoaded === totalImages) {
          allLoaded = true;
        }
      }
    );
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CENTER);
  textAlign(CENTER, CENTER);
  textSize(24);

  // Initialize audio analysis
  fft = new p5.FFT(0.8, 512);
  amp = new p5.Amplitude();

  // Initialize grid
  cols = ceil(width / cellSize);
  rows = ceil(height / cellSize);

  // Wait for images to load before creating grid
  // Grid will be initialized when play button is clicked
}

function draw() {
  background(0);

  // Loading screen
  if (!allLoaded) {
    drawLoadingScreen();
    return;
  }

  // Play button screen
  if (!isPlaying) {
    drawPlayButton();
    return;
  }

  // Main visualization
  // Analyze audio
  analyzeAudio();

  // Calculate song progress and intensity
  if (song.isPlaying()) {
    songProgress = song.currentTime() / song.duration();
    // Intensity curve: starts at 0.3, ramps up exponentially to 1.0
    intensity = 0.3 + (0.7 * pow(songProgress, 1.5));
  }

  // Update and draw grid
  updateGrid();
  drawGrid();

  // Cells swap automatically based on lifespan now
}

function drawLoadingScreen() {
  fill(255);
  textSize(32);
  text('LOADING SIGILS', width / 2, height / 2 - 60);

  // Progress bar
  let barWidth = 400;
  let barHeight = 40;
  let barX = width / 2 - barWidth / 2;
  let barY = height / 2;

  // Bar outline
  noFill();
  stroke(255);
  strokeWeight(2);
  rect(barX, barY, barWidth, barHeight);

  // Progress fill
  let progress = imagesLoaded / totalImages;
  fill(255, 0, 0);
  noStroke();
  rect(barX + 2, barY + 2, (barWidth - 4) * progress, barHeight - 4);

  // Progress text
  fill(255);
  textSize(18);
  text(`${imagesLoaded} / ${totalImages}`, width / 2, barY + barHeight + 40);
}

function drawPlayButton() {
  fill(255);
  textSize(48);
  text('TECHNOMAGI vs EGREGORES', width / 2, height / 2 - 100);

  textSize(24);
  text('Year 3000', width / 2, height / 2 - 50);

  // Pulsing play button
  let pulseSize = 80 + sin(frameCount * 0.05) * 10;

  fill(255, 0, 0);
  noStroke();
  circle(width / 2, height / 2 + 80, pulseSize);

  // Play triangle
  fill(0);
  triangle(
    width / 2 - 15, height / 2 + 60,
    width / 2 - 15, height / 2 + 100,
    width / 2 + 15, height / 2 + 80
  );

  fill(255);
  textSize(18);
  text('CLICK TO SUMMON', width / 2, height / 2 + 180);
}

function initializeGrid() {
  let numCells = 300; // Always 300 cells for maximum chaos

  for (let i = 0; i < numCells; i++) {
    let cell = createCell();
    gridCells.push(cell);
  }
}

function createCell() {
  let sigilIndex = getUniqueIndex();

  // Random position in grid space
  let gridX = random(0, cols);
  let gridY = random(0, rows);

  // Much higher effect probability - 60-70% of cells
  let effectProb = 0.6 + intensity * 0.1;

  return {
    gridX: gridX,
    gridY: gridY,
    targetGridX: gridX,
    targetGridY: gridY,
    x: gridX * cellSize,
    y: gridY * cellSize,
    size: cellSize,
    targetSize: cellSize,
    sigilIndex: sigilIndex,
    effect: random() < effectProb ? floor(random(1, 9)) : EFFECTS.NONE,
    effectIntensity: random(0.8, 1.5), // More intense effects
    rotation: 0,
    rotationSpeed: random(-0.05, 0.05), // Faster rotation
    buzzOffsetX: 0,
    buzzOffsetY: 0,
    alpha: 255,
    frameCreated: frameCount, // Track when this cell was created
    lifespan: floor(random(30, 60)), // Live for 0.5-1 second (at 60fps)
    velocity: createVector(random(-2, 2), random(-2, 2)), // Add velocity for movement
    audioScale: 1
  };
}

function getUniqueIndex() {
  if (availableIndices.length === 0) {
    // Replenish pool
    for (let i = 0; i < sigils.length; i++) {
      availableIndices.push(i);
    }
    shuffleArray(availableIndices);
  }
  return availableIndices.pop();
}

function returnIndex(index) {
  availableIndices.push(index);
}

function analyzeAudio() {
  let spectrum = fft.analyze();

  // Split into frequency bands
  let bassRange = spectrum.slice(0, floor(spectrum.length * 0.1));
  let midRange = spectrum.slice(floor(spectrum.length * 0.1), floor(spectrum.length * 0.5));
  let highRange = spectrum.slice(floor(spectrum.length * 0.5));

  bassEnergy = avg(bassRange) / 255;
  midEnergy = avg(midRange) / 255;
  highEnergy = avg(highRange) / 255;

  overallVolume = amp.getLevel();
}

function updateGrid() {
  // Keep 300 cells always
  while (gridCells.length < 300) {
    gridCells.push(createCell());
  }

  // Swap out cells that have exceeded their lifespan
  for (let i = gridCells.length - 1; i >= 0; i--) {
    let cell = gridCells[i];
    let age = frameCount - cell.frameCreated;

    if (age > cell.lifespan) {
      // Return old image to pool
      returnIndex(cell.sigilIndex);
      // Replace with new cell
      gridCells[i] = createCell();
      cell = gridCells[i]; // Update reference
    }
  }

  for (let cell of gridCells) {
    // DRAMATIC audio-reactive movement - multiple layers

    // Layer 1: Bass-driven explosive displacement
    let bassDisplacement = bassEnergy * 40 * (1 + intensity);
    cell.buzzOffsetX = random(-bassDisplacement, bassDisplacement);
    cell.buzzOffsetY = random(-bassDisplacement, bassDisplacement);

    // Layer 2: Mid-frequency flowing movement
    let midFlow = midEnergy * 20;
    cell.velocity.x += sin(frameCount * 0.1 + cell.gridX) * midFlow * 0.1;
    cell.velocity.y += cos(frameCount * 0.1 + cell.gridY) * midFlow * 0.1;

    // Layer 3: High-frequency jitter
    if (highEnergy > 0.5) {
      cell.velocity.x += random(-10, 10) * highEnergy;
      cell.velocity.y += random(-10, 10) * highEnergy;
    }

    // Apply velocity to position
    cell.x += cell.velocity.x;
    cell.y += cell.velocity.y;

    // Damping
    cell.velocity.mult(0.85);

    // Wrap around screen edges
    if (cell.x < -cellSize) cell.x = width + cellSize;
    if (cell.x > width + cellSize) cell.x = -cellSize;
    if (cell.y < -cellSize) cell.y = height + cellSize;
    if (cell.y > height + cellSize) cell.y = -cellSize;

    // MASSIVE audio-reactive size variation
    let sizeMultiplier = 1.0;
    sizeMultiplier += bassEnergy * 0.8; // Bass makes things huge
    sizeMultiplier += sin(frameCount * 0.05) * midEnergy * 0.4; // Mid adds pulse
    sizeMultiplier += highEnergy * 0.3; // High adds shimmer
    sizeMultiplier *= (0.7 + intensity * 0.6); // Grows with song

    cell.audioScale = lerp(cell.audioScale, sizeMultiplier, 0.2);
    cell.targetSize = cellSize * cell.audioScale;
    cell.size = lerp(cell.size, cell.targetSize, 0.3);

    // Faster rotation influenced by audio
    cell.rotation += cell.rotationSpeed * (1 + intensity + bassEnergy * 2);

    // Constantly change effects based on audio
    if (random() < 0.02 + intensity * 0.03) {
      let effectProb = 0.6 + intensity * 0.2 + bassEnergy * 0.1;
      cell.effect = random() < effectProb ? floor(random(1, 9)) : EFFECTS.NONE;
      cell.effectIntensity = 0.8 + random(0.7) + bassEnergy * 0.5;
    }

    // Bass hits change effects MORE
    if (bassEnergy > 0.8 && random() < 0.3) {
      cell.effect = floor(random(1, 9));
      cell.effectIntensity = 1.5 + bassEnergy;
    }
  }
}

function drawGrid() {
  for (let cell of gridCells) {
    push();

    let drawX = cell.x + cell.buzzOffsetX;
    let drawY = cell.y + cell.buzzOffsetY;

    translate(drawX, drawY);

    // Apply effects
    applyEffect(cell);

    // Draw the sigil
    tint(255, cell.alpha);
    image(sigils[cell.sigilIndex], 0, 0, cell.size, cell.size);

    pop();
  }
}

function applyEffect(cell) {
  let effectMult = cell.effectIntensity * (1 + intensity) * (1 + bassEnergy);

  switch(cell.effect) {
    case EFFECTS.DISPLACEMENT:
      // EXTREME displacement based on audio
      let displaceAmt = 30 * effectMult * (1 + bassEnergy * 2);
      translate(
        random(-displaceAmt, displaceAmt),
        random(-displaceAmt, displaceAmt)
      );
      break;

    case EFFECTS.SCANLINES:
      // Horizontal scan distortion
      let scanShift = sin(cell.y * 0.5 + frameCount * 0.2) * 20 * effectMult * midEnergy;
      translate(scanShift, 0);
      break;

    case EFFECTS.PIXELATE:
      // Chunky pixelated look via scale down/up
      let pixelAmt = 0.3 + bassEnergy * 0.4;
      scale(pixelAmt);
      scale(1 / pixelAmt);
      break;

    case EFFECTS.ROTATE_JITTER:
      // VIOLENT rotation from bass
      let rotAmt = effectMult * (1 + bassEnergy * 3);
      rotate(cell.rotation + random(-rotAmt, rotAmt));
      break;

    case EFFECTS.SCALE_PULSE:
      // Massive pulsing scale
      let pulseScale = 1 + sin(frameCount * 0.15 + cell.gridX) * 0.6 * effectMult;
      pulseScale += bassEnergy * 0.8; // Bass adds to pulse
      scale(pulseScale);
      break;

    case EFFECTS.RGB_SPLIT:
      // Simulate RGB split with multiple draws
      tint(255, 0, 0, 150);
      image(sigils[cell.sigilIndex], -5 * effectMult, 0, cell.size, cell.size);
      tint(0, 255, 0, 150);
      image(sigils[cell.sigilIndex], 5 * effectMult, 0, cell.size, cell.size);
      tint(0, 0, 255, 150);
      break;

    case EFFECTS.MIRROR:
      // Flip randomly and animate
      if (sin(frameCount * 0.1 + cell.gridX) > 0) scale(-1, 1);
      if (cos(frameCount * 0.08 + cell.gridY) > 0) scale(1, -1);
      break;

    case EFFECTS.EDGE_DISTORT:
      // Warping distortion
      let warpRot = sin(frameCount * 0.08 + cell.gridX * 0.1) * 0.8 * effectMult;
      let warpScale = 1 + cos(frameCount * 0.1 + cell.gridY * 0.1) * 0.5 * effectMult;
      rotate(warpRot * (1 + bassEnergy));
      scale(warpScale * (1 + midEnergy * 0.3), warpScale * (1 + highEnergy * 0.3));
      break;
  }

  // ALWAYS apply bass rotation jitter - make audio obvious
  if (bassEnergy > 0.5) {
    rotate(random(-0.3, 0.3) * bassEnergy * (1 + intensity));
  }

  // High frequency shimmer/shake
  if (highEnergy > 0.6) {
    translate(random(-5, 5) * highEnergy, random(-5, 5) * highEnergy);
  }

  // Mid frequency adds waviness
  if (midEnergy > 0.4) {
    let wave = sin(frameCount * 0.1 + cell.gridX) * midEnergy * 10;
    translate(wave, 0);
  }
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = floor(random(i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function avg(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function mousePressed() {
  // Start playback on first click
  if (!isPlaying && allLoaded) {
    isPlaying = true;

    // Initialize grid on first play
    if (gridCells.length === 0) {
      // Create pool of available indices
      for (let i = 0; i < sigils.length; i++) {
        availableIndices.push(i);
      }
      shuffleArray(availableIndices);

      // Initialize grid cells
      initializeGrid();
    }

    // Start the song
    song.loop();
    return;
  }

  // Toggle play/pause after started
  if (isPlaying) {
    if (song.isPlaying()) {
      song.pause();
    } else {
      song.play();
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  cols = ceil(width / cellSize);
  rows = ceil(height / cellSize);
}
