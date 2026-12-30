cmake_minimum_required(VERSION 3.25)
project(ftorrent_core CXX)

option(FT_FUZZ "Build the fuzzer (MSVC, x64) with AddressSanitizer" OFF)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
set(CMAKE_MSVC_RUNTIME_LIBRARY "MultiThreaded$<$<CONFIG:Debug>:Debug>")
# Small code, no exceptions or RTTI; the security options stay on.
set(CMAKE_CXX_FLAGS "/utf-8 /W4 /WX /GR- /EHs-c- /GS /guard:cf /Gy")
set(CMAKE_CXX_FLAGS_RELEASE "/O1 /DNDEBUG")
add_compile_definitions(_HAS_EXCEPTIONS=0 WIN32_LEAN_AND_MEAN NOMINMAX)
add_link_options(/guard:cf /DYNAMICBASE /NXCOMPAT "$<$<CONFIG:Release>:/OPT:REF;/OPT:ICF>")

if(FT_FUZZ)
  add_compile_options(/fsanitize=address /fsanitize=fuzzer /Zi)
endif()

add_library(ftcore STATIC src/bencode.cpp src/hash_win.cpp src/metainfo.cpp)
target_include_directories(ftcore PUBLIC src)
target_link_libraries(ftcore PUBLIC bcrypt)

if(FT_FUZZ)
  add_executable(fuzz_metainfo fuzz/fuzz_metainfo.cpp)
  target_link_libraries(fuzz_metainfo PRIVATE ftcore)
else()
  enable_testing()
  add_executable(test_core tests/test_core.cpp)
  target_link_libraries(test_core PRIVATE ftcore)
  add_test(NAME core COMMAND test_core)
endif()
